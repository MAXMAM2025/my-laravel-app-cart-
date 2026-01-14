import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { translations } from '@/Translations';

export default function Navbar() {
    // جلب locale من props التي يمررها السيرفر
    const { cart, locale } = usePage().props;
    const [langOpen, setLangOpen] = useState(false);
    
    // نستخدم locale الممرر أو 'en' كافتراضي
    const currentLocale = locale || 'en';
    const t = translations[currentLocale] || translations.en;

    const totalQty = cart?.reduce((sum, item) => sum + item.quantity, 0) || 0;
    const totalPrice = cart?.reduce((sum, item) => sum + (item.quantity * item.product.price), 0) || 0;

    return (
        <nav className="bg-white border-b shadow-sm px-6 py-4 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex items-center gap-8">
                    <Link href="/shop" className="text-2xl font-black text-indigo-600">NEXUS.</Link>
                    <div className="hidden md:flex gap-6 font-bold text-gray-500">
                        <Link href="/shop" className="hover:text-indigo-600 transition">{t.store}</Link>
                        <Link href="/admin/products" className="hover:text-indigo-600 transition">{t.admin}</Link>
                        <Link href="/orders" className="hover:text-indigo-600 transition">{t.orders}</Link>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-2 bg-gray-50 px-3 py-2.5 rounded-xl border border-gray-100">
                            <span>🌐</span> 
                            {/* سيظهر الاختصار المحدث هنا */}
                            <span className="font-bold uppercase text-xs">{currentLocale}</span>
                        </button>
                        
                        {langOpen && (
                            <div className="absolute right-0 mt-2 w-40 bg-white border rounded-xl shadow-xl z-[100] overflow-hidden">
                                {['en', 'ar', 'fr', 'de', 'pl'].map(code => (
                                    <Link 
                                        key={code} 
                                        href={`/lang/${code}`} 
                                        onClick={() => setLangOpen(false)} // إغلاق القائمة بعد الضغط
                                        className="block px-4 py-2 text-sm hover:bg-indigo-50 transition capitalize text-gray-700"
                                    >
                                        {code}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    <Link href="/cart" className="flex items-center gap-3 bg-slate-900 text-white px-4 py-2.5 rounded-xl hover:bg-indigo-600 transition">
                        <span className="text-xl">🛒</span>
                        <div className="flex flex-col border-l border-slate-700 pl-3 leading-none">
                            <span className="text-[10px] text-slate-400 font-bold mb-1 uppercase">{t.total}</span>
                            <span className="text-sm font-black">${totalPrice.toFixed(2)}</span>
                        </div>
                        <span className="bg-indigo-500 text-[10px] font-bold px-2 py-0.5 rounded-md">{totalQty}</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
}