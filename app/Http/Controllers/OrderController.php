<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\Order;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    /**
     * عرض تاريخ الطلبات الخاصة بالمستخدم
     */
    public function index()
    {
        // جلب الطلبات الخاصة بالمستخدم الحالي مرتبة من الأحدث للأقدم
        $orders = auth()->user()->orders()->latest()->get();

      // إذا كان اسم الملف Orders.tsx وموجود داخل مجلد Pages مباشرة
return Inertia::render('Orders', [
    'orders' => $orders
]);
    }

    /**
     * تنفيذ عملية الشراء (Checkout)
     */
    public function placeOrder(Request $request)
    {
        $userId = auth()->id();

        // 1. جلب عناصر السلة مع بيانات المنتجات
        $cartItems = CartItem::where('user_id', $userId)->with('product')->get();

        if ($cartItems->isEmpty()) {
            return back()->with('error', 'Your cart is empty!');
        }

        // استخدام Database Transaction لضمان تنفيذ كل العمليات أو إلغائها معاً في حال حدوث خطأ
        return DB::transaction(function () use ($cartItems, $userId) {
            
            // 2. حساب المبلغ الإجمالي للطلب
            $totalAmount = $cartItems->sum(function ($item) {
                return $item->product->price * $item->quantity;
            });

            // 3. إنشاء سجل الطلب في جدول orders
            $order = Order::create([
                'user_id' => $userId,
                'total_price' => $totalAmount,
                'status' => 'completed', // نعتبرها مكتملة فوراً للتبسيط
            ]);

            // 4. تحديث المخزون لكل منتج في الطلب
            foreach ($cartItems as $item) {
                $product = $item->product;

                if ($product->stock_quantity >= $item->quantity) {
                    $product->decrement('stock_quantity', $item->quantity);
                } else {
                    // في حال نفاد الكمية فجأة أثناء الدفع
                    throw new \Exception("Product {$product->name} is out of stock.");
                }
            }

            // 5. مسح سلة التسوق للمستخدم بعد نجاح العملية
            CartItem::where('user_id', $userId)->delete();

            // 6. التوجيه لصفحة الطلبات مع رسالة نجاح
            return redirect()->route('orders.index')->with('success', 'Order placed successfully!');
        });
    }
}