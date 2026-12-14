<?php
// Template for paystack-config.php, which apply.php reads.
//
// On the server, create paystack-config.php in this folder with the real
// Paystack secret key (Paystack dashboard -> Settings -> API Keys & Webhooks).
// Never commit paystack-config.php: it is listed in .gitignore.
return [
    'secret_key' => 'sk_live_REPLACE_ME',
];
