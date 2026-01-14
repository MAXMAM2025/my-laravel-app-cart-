import React from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import { translations } from '@/Translations';
import Navbar from '@/Components/Navbar';

export default function Cart() {
    const { cart, locale } = usePage().props;
    const t = translations[locale || 'en'] || translations.en;
    const totalPrice = cart?.reduce((sum, item) => sum + (item.quantity * item.product.price), 0) || 0;

    // دالة تحديث الكمية (زيادة أو نقصان)
    const updateQuantity = (id, newQuantity) => {
        if (newQuantity < 1) return; // منع الكمية من أن تكون أقل من 1
        
        router.patch(`/cart/${id}`, {
            quantity: newQuantity
        }, {
            preserveScroll: true // للحفاظ على مكان الصفحة عند الضغط
        });
    };

    const removeItem = (id) => {
        router.delete(`/cart/${id}`, { preserveScroll: true });
    };

    const handleCheckout = () => {
        router.post('/checkout');
    };

    return (
        <div className="min-h-screen bg-gray-50" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <Head title={t.my_cart} />
            <Navbar />

            <main className="max-w-4xl mx-auto py-12 px-6">
                <h1 className="text-3xl font-black text-slate-900 mb-8">{t.cart_title}</h1>

                {cart.length === 0 ? (
                    <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-200 text-center">
                        <span className="text-6xl mb-4 block">🛍️</span>
                        <p className="text-gray-500 font-medium mb-6">{t.empty_cart}</p>
                        <Link href="/shop" className="text-indigo-600 font-bold hover:underline">{t.store} ←</Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                            {cart.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-6 border-b last:border-0">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-indigo-50 p-3 rounded-2xl text-2xl">📦</div>
                                        <div>
                                            <h3 className="font-bold text-slate-800">{item.product.name}</h3>
                                            <p className="text-sm text-slate-500">${item.product.price}</p>
                                        </div>
                                    </div>

                                    {/* التحكم في الكمية */}
                                    <div className="flex items-center gap-3 bg-gray-100 p-1 rounded-xl">
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm font-bold text-indigo-600 hover:bg-indigo-50"
                                        >-</button>
                                        
                                        <span className="w-8 text-center font-black text-slate-700">{item.quantity}</span>
                                        
                                        <button 
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm font-bold text-indigo-600 hover:bg-indigo-50"
                                        >+</button>
                                    </div>

                                    <button 
                                        onClick={() => removeItem(item.id)}
                                        className="text-red-500 hover:text-red-700 font-bold text-sm"
                                    >{t.delete_item}</button>
                                </div>
                            ))}
                        </div>

                        <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row justify-between items-center gap-6">
                            <div>
                                <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">{t.grand_total}</p>
                                <h2 className="text-3xl font-black">${totalPrice.toFixed(2)}</h2>
                            </div>
                            <button onClick={handleCheckout} className="w-full md:w-auto bg-indigo-500 hover:bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black transition shadow-xl shadow-indigo-500/20">
                                {t.checkout}
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}