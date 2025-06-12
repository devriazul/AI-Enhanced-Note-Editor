<?php

return [
    /*
    |--------------------------------------------------------------------------
    | OpenAI API Key
    |--------------------------------------------------------------------------
    |
    | This is your OpenAI API key. You can find this in your OpenAI dashboard.
    |
    */
    'api_key' => env('OPENAI_API_KEY'),

    /*
    |--------------------------------------------------------------------------
    | OpenAI Organization
    |--------------------------------------------------------------------------
    |
    | This is your OpenAI organization ID. You can find this in your OpenAI dashboard.
    |
    */
    'organization' => env('OPENAI_ORGANIZATION'),

    /*
    |--------------------------------------------------------------------------
    | OpenAI Request Timeout
    |--------------------------------------------------------------------------
    |
    | The timeout in seconds for making requests to the OpenAI API.
    |
    */
    'request_timeout' => env('OPENAI_REQUEST_TIMEOUT', 30),
]; 