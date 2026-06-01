// src/pages/SupplierForm.jsx
import React, { useState } from 'react';
import API from './api';

export default function SupplierForm() {
    const [form, setForm] = useState({ supplierCode: '', supplierName: '', telephone: '', address: '', email: '' });
    const [msg, setMsg] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/suppliers', form);
            setMsg({ type: 'success', text: res.data.message });
            setForm({ supplierCode: '', supplierName: '', telephone: '', address: '', email: '' });
        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data?.error || 'Submission Failed' });
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Record Supplier Details</h2>
            {msg.text && (
                <div className={`p-4 mb-4 rounded-xl text-sm font-medium ${msg.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                    {msg.text}
                </div>
            )}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Supplier Code" value={form.supplierCode} onChange={e => setForm({...form, supplierCode: e.target.value})} className="p-3 border border-slate-200 rounded-lg focus:outline-emerald-500" required />
                <input type="text" placeholder="Supplier Name" value={form.supplierName} onChange={e => setForm({...form, supplierName: e.target.value})} className="p-3 border border-slate-200 rounded-lg focus:outline-emerald-500" required />
                <input type="text" placeholder="Telephone" value={form.telephone} onChange={e => setForm({...form, telephone: e.target.value})} className="p-3 border border-slate-200 rounded-lg focus:outline-emerald-500" required />
                <input type="text" placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="p-3 border border-slate-200 rounded-lg focus:outline-emerald-500" required />
                <input type="email" placeholder="Email Address" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="p-3 border border-slate-200 md:col-span-2 rounded-lg focus:outline-emerald-500" required />
                <button type="submit" className="md:col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-lg transition-colors shadow-sm">Save Supplier</button>
            </form>
        </div>
    );
}