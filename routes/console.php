<?php

use App\Models\Order;
use App\Mail\DailySalesReport;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Schedule;

Schedule::call(function () {
    $todayOrders = Order::whereDate('created_at', today())->get();
    $totalSales = $todayOrders->sum('total_price');

    if ($todayOrders->isNotEmpty()) {
        Mail::to('maraex2020@gmail.com')->send(new DailySalesReport($todayOrders, $totalSales));
    }
})->dailyAt('13:00');