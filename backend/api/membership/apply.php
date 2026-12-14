<?php
// Membership application: verifies the Paystack payment, then creates the
// user, membership and payment records and sends the welcome emails.
//
// The Paystack secret key lives in paystack-config.php next to this file
// (kept on the server only, never in git; see paystack-config.example.php).
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../../database/config.php';
// sendEmail() lives in utils/email.php; load it unless config.php already did.
if (!function_exists('sendEmail') && is_file(__DIR__ . '/../../utils/email.php')) {
    require_once __DIR__ . '/../../utils/email.php';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);

// ── Validate required fields ────────────────────────────────────────────────
$required = [
    'fullName', 'email', 'phone', 'country',
    'planId', 'planName', 'membershipType', 'paymentReference'
];
foreach ($required as $field) {
    if (empty($input[$field])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => "Missing required field: $field"]);
        exit();
    }
}

// ── Paystack secret key (from paystack-config.php on the server) ────────────
$paystackConfigFile = __DIR__ . '/paystack-config.php';
if (!is_file($paystackConfigFile)) {
    error_log('apply.php: paystack-config.php is missing');
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Payment configuration missing on server']);
    exit();
}
$paystackConfig = require $paystackConfigFile;
define('PAYSTACK_SECRET_KEY', $paystackConfig['secret_key'] ?? '');

// ── Verify payment with Paystack before doing anything else ─────────────────
function verifyPaystackPayment(string $reference): array {
    $url = 'https://api.paystack.co/transaction/verify/' . rawurlencode($reference);

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER     => [
            'Authorization: Bearer ' . PAYSTACK_SECRET_KEY,
            'Cache-Control: no-cache',
        ],
        CURLOPT_TIMEOUT        => 30,
        CURLOPT_SSL_VERIFYPEER => true,
    ]);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr  = curl_error($ch);
    curl_close($ch);

    if ($curlErr) {
        return ['verified' => false, 'message' => 'cURL error: ' . $curlErr];
    }

    $data = json_decode($response, true);

    if (!$data || !isset($data['status'])) {
        return ['verified' => false, 'message' => 'Invalid Paystack response'];
    }

    if (!$data['status']) {
        return ['verified' => false, 'message' => $data['message'] ?? 'Paystack returned an error'];
    }

    $txStatus = $data['data']['status'] ?? '';

    if ($txStatus !== 'success') {
        return [
            'verified' => false,
            'message'  => "Transaction status is '{$txStatus}', expected 'success'"
        ];
    }

    // Return verified transaction data for further validation
    return [
        'verified'  => true,
        'amount'    => $data['data']['amount'],          // in kobo/pesewas
        'currency'  => $data['data']['currency'],
        'email'     => $data['data']['customer']['email'] ?? '',
        'reference' => $data['data']['reference'],
        'paidAt'    => $data['data']['paid_at'] ?? '',
    ];
}

// ── Promo codes ─────────────────────────────────────────────────────────────
// Returns the discount percent if $code is the current promo code, applies to
// $planId, and the payment was made inside the offer window; otherwise 0.
// Uses the same promo-config.php as promo.php, so the two always agree.
function promoDiscountPercent(string $code, string $planId, string $paidAt): int {
    $code = strtoupper(trim($code));
    $configFile = __DIR__ . '/promo-config.php';
    if ($code === '' || !is_file($configFile)) {
        return 0;
    }
    $config = require $configFile;

    if (!hash_equals(strtoupper($config['code']), $code)) {
        return 0;
    }
    if (!in_array($planId, $config['plans'], true)) {
        return 0;
    }

    $utc      = new DateTimeZone('UTC');
    $startsAt = !empty($config['starts_at'])
        ? (new DateTime($config['starts_at'], $utc))->getTimestamp()
        : filemtime($configFile);
    $expiresAt = !empty($config['expires_at'])
        ? (new DateTime($config['expires_at'], $utc))->getTimestamp()
        : $startsAt + ((int) $config['duration_hours']) * 3600;

    // Judge the window by when Paystack took the payment, so someone who pays
    // just before the deadline is not refused a few seconds later.
    $paidTime = $paidAt !== '' ? strtotime($paidAt) : time();
    if ($paidTime === false) {
        $paidTime = time();
    }
    if ($paidTime < $startsAt || $paidTime >= $expiresAt) {
        return 0;
    }

    return (int) $config['discount_percent'];
}

// ── Map planId to ID prefix codes ──────────────────────────────────────────
function getMembershipCode(string $planId): string {
    $map = [
        'student'      => 'ST',
        'associate'    => 'ASO',   // was 'ASS'
        'professional' => 'PRO',
        'fellow'       => 'FEL',
        'institution'  => 'INS',
        'corporate'    => 'COR',
        'strategic'    => 'STR',
    ];

    $key = strtolower(trim($planId));
    return $map[$key] ?? strtoupper(substr($key, 0, 3));
}

// ── Generate the next sequential membership & certificate IDs ──────────────
function generateMemberIds(PDO $db, string $planId, string $year): array {
    $code = getMembershipCode($planId);

    $membershipPrefix  = "GoGMI-M{$code}{$year}-";
    $certificatePrefix = "GoGMI-C{$code}{$year}-";

    $stmt = $db->prepare("
        SELECT membership_id
        FROM memberships
        WHERE membership_id LIKE ?
        ORDER BY membership_id DESC
        LIMIT 1
        FOR UPDATE
    ");
    $stmt->execute([$membershipPrefix . '%']);
    $last = $stmt->fetchColumn();

    if ($last) {
        $parts   = explode('-', $last);
        $nextSeq = ((int) end($parts)) + 1;
    } else {
        $nextSeq = 1;
    }

    $paddedSeq     = str_pad($nextSeq, 5, '0', STR_PAD_LEFT);
    $membershipId  = $membershipPrefix  . $paddedSeq;
    $certificateId = $certificatePrefix . $paddedSeq;

    return [$membershipId, $certificateId];
}

// ── Expected amounts per plan (USD) for server-side amount validation ───────
// Paystack charges in GHS pesewas: USD price × USD_TO_GHS × 100.
// Keep these in step with the prices and rate in src/Components/Pages/Membership.jsx.
const PLAN_AMOUNTS_USD = [
    'student'      => 20,
    'associate'    => 100,
    'professional' => 200,
    'institution'  => 1000,
    'corporate'    => 3000,
];
const USD_TO_GHS = 10.88; // update this rate or fetch dynamically as needed

try {
    // ── Step 1: Verify payment with Paystack ────────────────────────────────
    $planId = strtolower(trim($input['planId']));

    // By-invitation plans skip payment verification
    $byInvitationPlans = ['fellow', 'strategic'];
    $isPayingPlan      = !in_array($planId, $byInvitationPlans, true);

    if ($isPayingPlan) {
        $verification = verifyPaystackPayment($input['paymentReference']);

        if (!$verification['verified']) {
            http_response_code(402);
            echo json_encode([
                'success' => false,
                'message' => 'Payment verification failed: ' . $verification['message']
            ]);
            exit();
        }

        // Validate email matches
        if (
            !empty($verification['email']) &&
            strtolower($verification['email']) !== strtolower($input['email'])
        ) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Payment email does not match application email'
            ]);
            exit();
        }

        // Validate amount (allow ±1 GHS tolerance for rounding). The full
        // price is always accepted; the discounted price only with a valid
        // promo code (checked here on the server, not trusted from the form).
        if (isset(PLAN_AMOUNTS_USD[$planId])) {
            $fullUSD     = PLAN_AMOUNTS_USD[$planId];
            $discount    = promoDiscountPercent(
                (string) ($input['promoCode'] ?? ''),
                $planId,
                (string) ($verification['paidAt'] ?? '')
            );
            $discountUSD = round($fullUSD * (100 - $discount) / 100, 2);

            $paidPesewas = (int) $verification['amount'];
            $tolerance   = 100; // 1 GHS
            $matches     = function (float $usd) use ($paidPesewas, $tolerance): bool {
                return abs($paidPesewas - $usd * USD_TO_GHS * 100) <= $tolerance;
            };

            if (!$matches($fullUSD) && !($discount > 0 && $matches($discountUSD))) {
                error_log(
                    "Amount mismatch for ref {$input['paymentReference']}: " .
                    "expected " . ($fullUSD * USD_TO_GHS * 100) . " pesewas" .
                    ($discount > 0 ? " or " . ($discountUSD * USD_TO_GHS * 100) . " with {$discount}% promo" : '') .
                    ", got {$paidPesewas} pesewas"
                );
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'Payment amount does not match the selected plan price'
                ]);
                exit();
            }
        }
    }

    // ── Step 2: Database operations ─────────────────────────────────────────
    $db = getDBConnection();

    // Check duplicate payment reference
    if ($isPayingPlan) {
        $stmt = $db->prepare("SELECT id FROM memberships WHERE payment_reference = ?");
        $stmt->execute([$input['paymentReference']]);
        if ($stmt->fetch()) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'This payment reference has already been used'
            ]);
            exit();
        }
    }

    // Check if email already exists
    $stmt = $db->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$input['email']]);
    if ($stmt->fetch()) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Email already registered']);
        exit();
    }

    // Auto-generate a secure password — member uses Forgot Password to set their own
    $autoPassword   = bin2hex(random_bytes(16));
    $hashedPassword = password_hash($autoPassword, PASSWORD_DEFAULT);
    $token          = bin2hex(random_bytes(32));
    $year           = date('Y');

    $db->beginTransaction();

    [$membershipId, $certificateId] = generateMemberIds($db, $input['planId'], $year);

    // Insert user
    $stmt = $db->prepare("
        INSERT INTO users (
            full_name, email, password, phone, country,
            organization, organization_email, position, date_of_birth,
            role, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'member', NOW())
    ");
    $stmt->execute([
        $input['fullName'],
        $input['email'],
        $hashedPassword,
        $input['phone'],
        $input['country'],
        $input['organization']      ?? '',
        $input['organizationEmail'] ?? '',
        $input['position']          ?? '',
        $input['dateOfBirth']       ?? null,
    ]);
    $userId = $db->lastInsertId();

    // Insert membership
    $expiryDate = date('Y-m-d', strtotime('+1 year'));

    $stmt = $db->prepare("
        INSERT INTO memberships (
            user_id, plan_id, plan_name, membership_type,
            membership_id, certificate_id, certificate_number,
            amount, currency, payment_reference,
            status, start_date, expiry_date, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', NOW(), ?, NOW())
    ");
    $stmt->execute([
        $userId,
        $input['planId'],
        $input['planName'],
        $input['membershipType'],
        $membershipId,
        $certificateId,
        $certificateId,   // certificate_number — backwards compatibility
        $input['amount']   ?? 0,
        $input['currency'] ?? 'USD',
        $input['paymentReference'],
        $expiryDate,
    ]);
    $dbMembershipRowId = $db->lastInsertId();

    // Insert payment record
    $stmt = $db->prepare("
        INSERT INTO payments (
            user_id, membership_id, amount, currency,
            payment_method, payment_reference, status, created_at
        ) VALUES (?, ?, ?, ?, 'paystack', ?, 'completed', NOW())
    ");
    $stmt->execute([
        $userId,
        $dbMembershipRowId,
        $input['amount']   ?? 0,
        $input['currency'] ?? 'USD',
        $input['paymentReference'],
    ]);

    $db->commit();

    $promoLine = !empty($input['promoCode'])
        ? "<p><strong>Promo Code:</strong> {$input['promoCode']} (" . ((int) ($input['discountPercent'] ?? 0)) . "% off)</p>"
        : '';

    // ── Admin notification email ────────────────────────────────────────────
    $adminEmailBody = "
        <h2>New Membership Application</h2>
        <p><strong>Name:</strong> {$input['fullName']}</p>
        <p><strong>Email:</strong> {$input['email']}</p>
        <p><strong>Phone:</strong> {$input['phone']}</p>
        <p><strong>Date of Birth:</strong> " . ($input['dateOfBirth'] ?? 'N/A') . "</p>
        <p><strong>Country:</strong> {$input['country']}</p>
        <p><strong>Organization:</strong> " . ($input['organization'] ?? 'N/A') . "</p>
        <p><strong>Organization Email:</strong> " . ($input['organizationEmail'] ?? 'N/A') . "</p>
        <p><strong>Position:</strong> " . ($input['position'] ?? 'N/A') . "</p>
        <p><strong>Membership Plan:</strong> {$input['planName']}</p>
        <p><strong>Plan ID:</strong> {$input['planId']}</p>
        <p><strong>Type:</strong> {$input['membershipType']}</p>
        <p><strong>Amount:</strong> {$input['currency']} {$input['amount']}</p>
        {$promoLine}
        <p><strong>Payment Reference:</strong> {$input['paymentReference']}</p>
        <p><strong>Payment Verified:</strong> " . ($isPayingPlan ? 'Yes (Paystack API)' : 'N/A (By Invitation)') . "</p>
        <p><strong>Membership ID:</strong> $membershipId</p>
        <p><strong>Certificate ID:</strong> $certificateId</p>
        <p><strong>Date:</strong> " . date('Y-m-d H:i:s') . "</p>
    ";

    // The membership is saved by now, so an email problem must not report the
    // activation as failed; log it instead.
    $safeSendEmail = function ($to, $subject, $body) {
        if (!function_exists('sendEmail')) {
            error_log('apply.php: sendEmail() is not available; email to ' . $to . ' not sent');
            return;
        }
        try {
            sendEmail($to, $subject, $body);
        } catch (Throwable $e) {
            error_log('apply.php: email to ' . $to . ' failed: ' . $e->getMessage());
        }
    };

    $safeSendEmail('info@gogmi.org.gh', 'New GoGMI Membership Application', $adminEmailBody);

    // ── Welcome email to new member ─────────────────────────────────────────
    $memberEmailBody = "
        <h2>Welcome to GoGMI!</h2>
        <p>Dear {$input['fullName']},</p>
        <p>Thank you for joining the Gulf of Guinea Maritime Institute. Your membership has been successfully activated.</p>

        <h3>Membership Details:</h3>
        <p><strong>Plan:</strong> {$input['planName']}</p>
        <p><strong>Membership ID:</strong> $membershipId</p>
        <p><strong>Certificate ID:</strong> $certificateId</p>
        <p><strong>Start Date:</strong> " . date('Y-m-d') . "</p>
        <p><strong>Expiry Date:</strong> $expiryDate</p>

        <h3>Login Details:</h3>
        <p><strong>Email:</strong> {$input['email']}</p>
        <p>Please use the <strong>Forgot Password</strong> option on the login page to set your password and access your member dashboard.</p>

        <p>Login at: <a href='https://gogmi.org.gh/login'>https://gogmi.org.gh/login</a></p>

        <p>For any questions, please contact us at info@gogmi.org.gh</p>

        <p>Best regards,<br>GoGMI Team</p>
    ";

    $safeSendEmail($input['email'], 'Welcome to GoGMI - Membership Activated', $memberEmailBody);

    // ── Success response ────────────────────────────────────────────────────
    echo json_encode([
        'success' => true,
        'message' => 'Membership activated successfully',
        'data'    => [
            'token'             => $token,
            'membershipId'      => $membershipId,
            'certificateId'     => $certificateId,
            'certificateNumber' => $certificateId,
            'user'              => [
                'id'       => $userId,
                'email'    => $input['email'],
                'fullName' => $input['fullName'],
                'role'     => 'member',
            ],
            'membership' => [
                'id'                => $dbMembershipRowId,
                'planName'          => $input['planName'],
                'membershipId'      => $membershipId,
                'certificateId'     => $certificateId,
                'certificateNumber' => $certificateId,
                'status'            => 'active',
                'expiryDate'        => $expiryDate,
            ],
        ],
    ]);

} catch (PDOException $e) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    error_log('Membership application DB error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error occurred', 'error' => $e->getMessage()]);

} catch (Throwable $e) {
    // Throwable also catches PHP errors (undefined function, type errors),
    // so the site gets a readable message instead of an empty 500.
    if (isset($db) && $db instanceof PDO && $db->inTransaction()) {
        $db->rollBack();
    }
    error_log('Membership application error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'An error occurred', 'error' => $e->getMessage()]);
}
