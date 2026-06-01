// src/pages/ShipmentForm.jsx
import React, { useState } from 'react';
import API from './api';

export default function ShipmentForm() {
    const [form, setForm] = useState({ shipmentNumber: '', shipmentDate: '', shipmentStatus: 'In Transit', destination: '' });
    const [msg, setMsg] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/shipments', form);
            setMsg({ type: 'success', text: res.data.message });
            setForm({ shipmentNumber: '', shipmentDate: '', shipmentStatus: 'In Transit', destination: '' });
        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data?.error || 'Submission Failed' });
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Record Shipment Details</h2>
            {msg.text && (
                <div className={`p-4 mb-4 rounded-xl text-sm font-medium ${msg.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                    {msg.text}
                </div>
            )}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Shipment Number" value={form.shipmentNumber} onChange={e => setForm({...form, shipmentNumber: e.target.value})} className="p-3 border border-slate-200 rounded-lg focus:outline-emerald-500" required />
                <input type="date" value={form.shipmentDate} onChange={e => setForm({...form, shipmentDate: e.target.value})} className="p-3 border border-slate-200 rounded-lg focus:outline-emerald-500" required />
                <select value={form.shipmentStatus} onChange={e => setForm({...form, shipmentStatus: e.target.value})} className="p-3 border border-slate-200 rounded-lg focus:outline-emerald-500">
                    <option value="In Transit">In Transit</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                </select>
                <input type="text" placeholder="Destination" value={form.destination} onChange={e => setForm({...form, destination: e.target.value})} className="p-3 border border-slate-200 rounded-lg focus:outline-emerald-500" required />
                <button type="submit" className="md:col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-lg transition-colors shadow-sm">Save Shipment</button>
            </form>
        </div>
    );
}