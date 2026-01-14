import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import Navbar from '@/Components/Navbar';

export default function Checkout({ cartItems, total }) {
    // إعداد فورم بيانات الشحن
    const { data, setData, post, processing, errors } = useForm({
        city: '',
        address: '',
        phone: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        // التأكد من أن الرابط مطابق تماماً للمسار في Laravel
        post('/checkout', {
            onSuccess: () => alert('تم استلام طلبك بنجاح!'),
            onError: () => alert('يرجى التحقق من البيانات المدخلة'),
        });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="إتمام الطلب" />
            <Navbar />

            <div className="max-w-6xl mx-auto p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* قسم الفورم */}
                <div className="bg-white p-8 rounded-3xl shadow-sm">
                    <h2 className="text-2xl font-bold mb-6 text-right">بيانات الشحن</h2>
                    <form onSubmit={submit} className="space-y-6 text-right" dir="rtl">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">المدينة</label>
                            <input 
                                type="text" 
                                className="w-full border-gray-200 rounded-xl p-3 focus:ring-indigo-500"
                                value={data.city} 
                                onChange={e => setData('city', e.target.value)} 
                            />
                            {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">العنوان التفصيلي</label>
                            <textarea 
                                className="w-full border-gray-200 rounded-xl p-3 focus:ring-indigo-500"
                                rows={3}
                                value={data.address} 
                                onChange={e => setData('address', e.target.value)}
                            ></textarea>
                            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">رقم الهاتف</label>
                            <input 
                                type="text" 
                                className="w-full border-gray-200 rounded-xl p-3 focus:ring-indigo-500 text-left"
                                value={data.phone} 
                                onChange={e => setData('phone', e.target.value)} 
                            />
                            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                        </div>

                        <button 
                            disabled={processing}
                            className="w-full bg-black text-white py-4 rounded-2xl font-bold text-lg hover:bg-gray-800 transition disabled:opacity-50"
                        >
                            {processing ? 'جاري معالجة الطلب...' : 'تأكيد الطلب والدفع'}
                        </button>
                    </form>
                </div>

                {/* قسم ملخص السلة */}
                <div className="bg-gray-100 p-8 rounded-3xl h-fit">
                    <h2 className="text-2xl font-bold mb-6 text-right">ملخص الطلب</h2>
                    <div className="space-y-4 mb-6">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
                                <span className="font-bold">${item.product.price * item.quantity}</span>
                                <div className="text-right">
                                    <p className="font-bold">{item.product.name}</p>
                                    <p className="text-xs text-gray-500">الكمية: {item.quantity}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-300 pt-4 flex justify-between items-center font-black text-2xl">
                        <span className="text-indigo-600">${total}</span>
                        <span>الإجمالي</span>
                    </div>
                </div>
            </div>
        </div>
    );
}