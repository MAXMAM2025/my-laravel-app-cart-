<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            
            // 1. تمرير حالة اللغة الحالية لواجهة React
            'locale' => app()->getLocale(),

            // 2. تمرير بيانات المستخدم المسجل
            'auth' => [
                'user' => $request->user(),
            ],
            'locale' => app()->getLocale(),
            // 3. تمرير بيانات السلة (مهمة جداً لعمل الـ Navbar الاحترافي)
            'cart' => $request->user() 
                ? $request->user()->cartItems()->with('product')->get() 
                : [],
        ];
    }
};