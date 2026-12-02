<?php

use Illuminate\Support\Facades\Artisan;

# To understand the purpose of this function(and file), run "php artisan greet" in the console
Artisan::command('greet', function () {
    $this->comment("Saying Hello");
});
