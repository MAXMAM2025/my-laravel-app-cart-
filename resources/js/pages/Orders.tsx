import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import Navbar from '@/Components/Navbar';
import { translations } from '@/Translations';

export default function Orders({ orders }) {
    const { locale } = usePage().props;
    const t = translations[locale] || translations.en;
    const dir = locale === 'ar' ? 'rtl' : 'ltr';

    return (
        <div className="min-h-screen bg-gray-50" dir={dir}>
            <Head title={t.orders} />
            <Navbar />
            
            <div className="max-w-5xl mx-auto p-8">
                <h1 className="text-3xl font-black mb-8">{t.orders}</h1>
                
                <div className="bg-white rounded-[2.5rem] shadow-sm overflow-hidden">
                    {orders.length === 0 ? (
                        <div className="p-20 text-center text-gray-400 font-bold italic">
                            {t.no_orders}
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-6 text-sm font-black uppercase text-gray-500">{t.order_id}</th>
                                    <th className="p-6 text-sm font-black uppercase text-gray-500">{t.date}</th>
                                    <th className="p-6 text-sm font-black uppercase text-gray-500">{t.total}</th>
                                    <th className="p-6 text-sm font-black uppercase text-gray-500">{t.status}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order.id} className="border-b last:border-0 hover:bg-indigo-50/30 transition">
                                        <td className="p-6 font-bold text-indigo-600">#ORD-{order.id}</td>
                                        <td className="p-6 text-gray-600">
                                            {new Date(order.created_at).toLocaleDateString(locale)}
                                        </td>
                                        <td className="p-6 font-black text-slate-900">${order.total_price}</td>
                                        <td className="p-6">
                                            <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-xs font-black uppercase">
                                                {t.completed}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}