<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * عرض صفحة المتجر للمستخدمين
     */
    public function index()
    {
        return Inertia::render('Shop', [
            'products' => Product::all()
        ]);
    }

    /**
     * عرض لوحة تحكم الإدارة للمنتجات
     */
    public function adminIndex()
    {
    // جلب المنتجات مع ترتيبها من الأحدث
    $products = \App\Models\Product::latest()->get();

    return Inertia::render('Admin/Products', [
        'products' => $products
    ]);
    }

    /**
     * تخزين منتج جديد في قاعدة البيانات
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
        ]);

        Product::create($validated);

        return back()->with('message', 'تم إضافة المنتج بنجاح');
    }

    /**
     * تحديث كمية المخزن (التي سببت الخطأ الأخير)
     */
    public function updateStock(Request $request, Product $product)
    {
        $validated = $request->validate([
            'stock_quantity' => 'required|integer|min:0',
        ]);

        $product->update([
            'stock_quantity' => $validated['stock_quantity'],
        ]);
        if ($product->stock_quantity <= 0) {
         // إرسال البريد عبر قائمة الانتظار (Queue) لسرعة الأداء
         Mail::to('maraex2020@gmail.com')->send(new LowStockWarning($product));
}
        return back()->with('message', 'تم تحديث الكمية');
    }
    

    /**
     * حذف منتج نهائياً
     */
    public function destroy($id)
    {
        $product = Product::findOrFail($id);
        $product->delete();

        return back()->with('message', 'تم حذف المنتج');
    }
}