<div style="font-family: sans-serif; direction: rtl; text-align: right;">
    <h2 style="color: #4f46e5;">تقرير المبيعات اليومي</h2>
    <p>إجمالي مبيعات اليوم: <strong>${{ $totalSales }}</strong></p>
    <hr>
    <table style="width: 100%; border-collapse: collapse;">
        <thead>
            <tr style="background: #f3f4f6;">
                <th style="padding: 10px; border: 1px solid #ddd;">رقم الطلب</th>
                <th style="padding: 10px; border: 1px solid #ddd;">المبلغ</th>
            </tr>
        </thead>
        <tbody>
            @foreach($orders as $order)
            <tr>
                <td style="padding: 10px; border: 1px solid #ddd;">#{{ $order->id }}</td>
                <td style="padding: 10px; border: 1px solid #ddd;">${{ $order->total_price }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</div>