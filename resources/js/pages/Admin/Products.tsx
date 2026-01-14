import React, { useState } from 'react';
import { usePage, router, Head, useForm } from '@inertiajs/react';
import { translations } from '@/Translations';
import Navbar from '@/Components/Navbar';

export default function InventoryPage() {
    const { products, locale } = usePage().props;
    const t = translations[locale] || translations.en;
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const { data, setData, post, patch, reset, processing, errors } = useForm({
        name: '',
        price: '',
        stock_quantity: '',
    });

    const openModal = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setData({
                name: product.name,
                price: product.price,
                stock_quantity: product.stock_quantity,
            });
        } else {
            setEditingProduct(null);
            reset();
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // منع الصفحة من التحديث
        console.log("Submitting form...", data); // للتأكد في Console أن الزر يعمل

        if (editingProduct) {
            // تحديث منتج موجود - استخدام المسار المباشر لضمان العمل
            patch(`/admin/products/${editingProduct.id}`, {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
                preserveScroll: true
            });
        } else {
            // إضافة منتج جديد - المسار المباشر كما هو في web.php
            post('/admin/products', {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
                preserveScroll: true
            });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <Head title={t.manage_products} />
            <Navbar />

            <main className="max-w-7xl mx-auto py-10 px-6">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-black text-slate-900">{t.manage_products}</h1>
                    <button 
                        onClick={() => openModal()}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
                    >
                        + {t.add_product}
                    </button>
                </div>

                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-start border-collapse">
                        <thead className="bg-gray-50/50 text-gray-400 uppercase text-[11px] font-black tracking-widest">
                            <tr>
                                <th className="px-8 py-5 text-start">{t.product_name}</th>
                                <th className="px-8 py-5 text-center">{t.price}</th>
                                <th className="px-8 py-5 text-center">{t.stock}</th>
                                <th className="px-8 py-5 text-end">{t.edit}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-indigo-50/30 transition">
                                    <td className="px-8 py-5 font-bold text-slate-700">{product.name}</td>
                                    <td className="px-8 py-5 text-center font-black text-slate-900">${product.price}</td>
                                    <td className="px-8 py-5 text-center">
                                        <span className={`px-4 py-1.5 rounded-full text-xs font-black ${product.stock_quantity < 5 ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                            {product.stock_quantity}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-end">
                                        <button onClick={() => openModal(product)} className="text-indigo-600 font-black hover:text-indigo-800 transition">{t.edit}</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {isModalOpen && (
                    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[200] p-4">
                        <div className="bg-white rounded-[3rem] p-10 w-full max-w-md shadow-2xl">
                            <h2 className="text-3xl font-black mb-8 text-slate-900">
                                {editingProduct ? t.edit : t.add_product}
                            </h2>
                            
                            {/* التأكد من ربط onSubmit بالدالة */}
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-[11px] uppercase tracking-[0.2em] font-black text-gray-400 mb-2">{t.product_name}</label>
                                    <input 
                                        type="text" 
                                        value={data.name} 
                                        onChange={e => setData('name', e.target.value)} 
                                        className="w-full border-gray-100 rounded-2xl p-4 bg-gray-50 focus:ring-2 focus:ring-indigo-500 transition outline-none font-bold" 
                                        required 
                                    />
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[11px] uppercase tracking-[0.2em] font-black text-gray-400 mb-2">{t.price}</label>
                                        <input 
                                            type="number" 
                                            step="0.01" 
                                            value={data.price} 
                                            onChange={e => setData('price', e.target.value)} 
                                            className="w-full border-gray-100 rounded-2xl p-4 bg-gray-50 focus:ring-2 focus:ring-indigo-500 transition outline-none font-bold" 
                                            required 
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] uppercase tracking-[0.2em] font-black text-gray-400 mb-2">{t.stock}</label>
                                        <input 
                                            type="number" 
                                            value={data.stock_quantity} 
                                            onChange={e => setData('stock_quantity', e.target.value)} 
                                            className="w-full border-gray-100 rounded-2xl p-4 bg-gray-50 focus:ring-2 focus:ring-indigo-500 transition outline-none font-bold" 
                                            required 
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button 
                                        type="submit" 
                                        disabled={processing} 
                                        className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-black hover:bg-indigo-700 transition disabled:opacity-50 shadow-lg shadow-indigo-100"
                                    >
                                        {processing ? '...' : t.save}
                                    </button>
                                    <button 
                                        type="button" 
                                        onClick={() => setIsModalOpen(false)} 
                                        className="flex-1 bg-gray-100 text-gray-500 py-4 rounded-2xl font-black hover:bg-gray-200 transition"
                                    >
                                        {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}