<?php

namespace App\Http\Controllers;

class PageController extends Controller
{
    /**
     * Display the welcome page.
     */
    public function welcome()
    {
        return view('welcome');
    }

    /**
     * Display the blocked user page.
     */
    public function blocke()
    {
        return view('blocke');
    }

    /**
     * Display the authenticated user's profile.
     */
    public function profile()
    {
        return view('profile');
    }

    /**
     * Display the user's products page.
     */
    public function myProduct()
    {
        return view('myProduct');
    }
}
