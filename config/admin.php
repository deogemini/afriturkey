<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Initial administrator
    |--------------------------------------------------------------------------
    |
    | Used by the AdminUserSeeder to create the first admin panel account.
    | Change the password after the first sign-in on a live server.
    |
    */

    'name' => env('ADMIN_NAME', 'AfriTurkiye Admin'),
    'email' => env('ADMIN_EMAIL', 'admin@afriturkiye.com'),
    'password' => env('ADMIN_PASSWORD'),

];
