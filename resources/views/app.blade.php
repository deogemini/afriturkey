<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>AfriTurkiye | Dental &amp; Implant Centre</title>
    <meta name="description" content="AfriTurkiye Dental &amp; Implant Center — specialist-led, digitally enabled dentistry in Dar es Salaam: endodontics, implants, orthodontics, restorative care, real clinical journeys and our clinical magazine.">
    <link rel="icon" type="image/png" href="/images/site/ac20fe5d3fec.png">
    @viteReactRefresh
    @vite('resources/js/app.jsx')
</head>
<body>
    <div id="app"></div>
</body>
</html>
