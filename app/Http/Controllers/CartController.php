<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CartController extends Controller
{
    // عرض صفحة السلة المنفصلة (التفاصيل)
   public function index()
{
    $cartItems = auth()->user()->cartItems()->with('product')->get();
    $total = $cartItems->sum(function($item) {
        return $item->product->price * $item->quantity;
    });

    return Inertia::render('Carts', [
        'cartItems' => $cartItems, // تأكد من أن الاسم هنا يطابق الاسم في React
        'total' => $total
    ]);
}
    // إضافة للسلة + خصم من المخزن
    public function store(Request $request)
    {
        $product = Product::findOrFail($request->product_id);
        
        if ($product->stock_quantity > 0) {
            $cartItem = Auth::user()->cartItems()->firstOrCreate(
                ['product_id' => $product->id],
                ['quantity' => 0]
            );
            $cartItem->increment('quantity');
        }

        return redirect()->back();
    }
public function update(Request $request, $id)
{
    $request->validate([
        'quantity' => 'required|integer|min:1'
    ]);

    $cartItem = \App\Models\CartItem::findOrFail($id);
    
    // حماية: التأكد أن العنصر يخص المستخدم الحالي
    if ($cartItem->user_id !== auth()->id()) {
        abort(403);
    }

    $cartItem->update([
        'quantity' => $request->quantity
    ]);

    return back();
}
    // حذف من السلة + إرجاع للمخزن (طلبك)
    public function destroy($id)
    {
        $cartItem = Auth::user()->cartItems()->findOrFail($id);
        $product = $cartItem->product;

        // إرجاع الكمية التي كانت في السلة إلى المخزن
        $product->increment('stock_quantity', $cartItem->quantity);
        
        $cartItem->delete();

        return redirect()->back();
    }
}