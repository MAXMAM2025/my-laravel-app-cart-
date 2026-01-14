import React from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import Navbar from '@/Components/Navbar';
import { translations } from '@/Translations';

export default function Shop({ products }) {
    const { locale } = usePage().props;
    const t = translations[locale] || translations.en;
    const dir = locale === 'ar' ? 'rtl' : 'ltr';

    const addToCart = (id) => router.post('/cart/add', { product_id: id }, { preserveScroll: true });

    return (
        <div className="min-h-screen bg-gray-50" dir={dir}>
            <Head title={t.store} />
            <Navbar />
            <main className="max-w-7xl mx-auto p-8 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map(product => (
                    <div key={product.id} className="bg-white border rounded-[2rem] p-5 shadow-sm relative group overflow-hidden">
                        {product.stock_quantity <= 0 && (
                            <div className="absolute inset-0 bg-white/70 z-10 flex items-center justify-center backdrop-blur-[2px]">
                                <span className="bg-rose-600 text-white px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest">{t.sold_out}</span>
                            </div>
                        )}
                        <div className="h-48 bg-gray-100 rounded-3xl mb-4"></div>
                        <h3 className="font-bold text-xl mb-1">{product.name}</h3>
                        <div className="flex justify-between items-center mt-6">
                            <span className="text-2xl font-black text-slate-900">${product.price}</span>
                            <button onClick={() => addToCart(product.id)} disabled={product.stock_quantity <= 0} className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black hover:bg-indigo-700 transition disabled:bg-gray-200 uppercase text-xs">
                                {t.add_to_cart}
                            </button>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
}