<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\CartController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    // --- المتجر (Shopping Page) ---
    // هذه الصفحة التي تحتوي على الكروت وعلامة Sold Out والشريط العلوي
    Route::get('/shop', [ProductController::class, 'index'])->name('shop.index');

    // --- سلة التسوق (Cart Details) ---
    // الصفحة التي تظهر عند الضغط على Details في المنسدلة (للحذف والتعديل)
    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/cart/add', [CartController::class, 'store'])->name('cart.store');
    Route::delete('/cart/remove/{id}', [CartController::class, 'destroy'])->name('cart.destroy');
    Route::patch('/cart/{id}', [CartController::class, 'update'])->name('cart.update');
    // --- لوحة التحكم بالمنتجات (Admin - Product Management) ---
    // الصفحة التي تمكنك من إضافة منتج جديد أو حذفه نهائياً
    Route::get('/admin/products', [ProductController::class, 'adminIndex'])->name('products.admin');
    Route::post('/admin/products', [ProductController::class, 'store'])->name('products.store');
    Route::delete('/admin/products/{id}', [ProductController::class, 'destroy'])->name('products.destroy');

   // تحديث كمية المنتج في المخزن (للمسؤول)
  Route::patch('/admin/products/{product}', [ProductController::class, 'updateStock'])->name('admin.products.updateStock');

    // تحديث كمية المنتج في السلة (للمستخدم)
   Route::patch('/cart/update/{cartItem}', [CartController::class, 'updateQuantity'])->name('cart.updateQuantity');
   Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
   
   Route::get('/checkout', [OrderController::class, 'checkout'])->name('checkout.index');
   Route::post('/checkout', [OrderController::class, 'placeOrder'])->name('checkout.store');
});
// تغيير اللغة وتخزينها في الجلسة
Route::get('lang/{locale}', function ($locale) {
    if (in_array($locale, ['ar', 'en', 'fr', 'de', 'pl'])) {
        session()->put('locale', $locale);
    }
    return redirect()->back();
})->name('lang.switch');

require __DIR__.'/settings.php';
