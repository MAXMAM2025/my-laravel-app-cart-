<div style="font-family: sans-serif; direction: rtl; text-align: right; border: 2px solid #ef4444; padding: 20px; border-radius: 15px;">
    <h2 style="color: #ef4444;">⚠️ تحذير: انخفاض المخزون</h2>
    <p>نود إعلامكم بأن المنتج <strong>{{ $product->name }}</strong> قد نفد أو قارب على النفاذ.</p>
    <p>الكمية المتبقية حالياً: <span style="font-size: 20px; font-weight: bold; color: #ef4444;">{{ $product->stock_quantity }}</span></p>
    <a href="{{ url('/admin/products') }}" style="background: #000; color: #fff; padding: 10px 20px; text-decoration: none; border-radius: 10px;">تحديث المخزن الآن</a>
</div>