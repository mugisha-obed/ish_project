// src/pages/DeliveryForm.jsx
import React, { useState, useEffect } from 'react';
import API from './api';

export default function DeliveryForm() {
    const [deliveries, setDeliveries] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [shipments, setShipments] = useState([]);
    const [editingId, setEditingId] = useState(null);
    
    const [form, setForm] = useState({ deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: 'Pending', supplierCode: '', shipmentNumber: '' });

    useEffect(() => {
        fetchData();
        API.get('/suppliers').then(res => setSuppliers(res.data));
        API.get('/shipments').then(res => setShipments(res.data));
    }, []);

    const fetchData = async () => {
        const res = await API.get('/deliveries');
        setDeliveries(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await API.put(`/deliveries/${editingId}`, form);
            setEditingId(null);
        } else {
            await API.post('/deliveries', form);
        }
        setForm({ deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: 'Pending', supplierCode: '', shipmentNumber: '' });
        fetchData();
    };

    const handleEdit = (item) => {
        setEditingId(item.deliveryCode);
        setForm({ ...item, deliveryDate: item.deliveryDate.substring(0, 10) });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Confirm deletion?')) {
            await API.delete(`/deliveries/${id}`);
            fetchData();
        }
    };

    return (
        <div className="space-y-8">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
                <h3 className="text-xl font-bold text-slate-800 md:col-span-3">{editingId ? 'Edit Delivery Mode' : 'New Product Delivery Entry'}</h3>
                
                <input type="text" placeholder="Delivery Code" disabled={!!editingId} value={form.deliveryCode} onChange={e => setForm({...form, deliveryCode: e.target.value})} className="p-3 border border-slate-200 rounded-lg" required />
                <input type="date" value={form.deliveryDate} onChange={e => setForm({...form, deliveryDate: e.target.value})} className="p-3 border border-slate-200 rounded-lg" required />
                <input type="number" placeholder="Quantity Delivered" value={form.quantityDelivered} onChange={e => setForm({...form, quantityDelivered: e.target.value})} className="p-3 border border-slate-200 rounded-lg" required />
                
                <select value={form.deliveryStatus} onChange={e => setForm({...form, deliveryStatus: e.target.value})} className="p-3 border border-slate-200 rounded-lg">
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

                <select value={form.supplierCode} onChange={e => setForm({...form, supplierCode: e.target.value})} className="p-3 border border-slate-200 rounded-lg" required>
                    <option value="">-- Choose Supplier --</option>
                    {suppliers.map(s => <option key={s.supplierCode} value={s.supplierCode}>{s.supplierName}</option>)}
                </select>

                <select value={form.shipmentNumber} onChange={e => setForm({...form, shipmentNumber: e.target.value})} className="p-3 border border-slate-200 rounded-lg" required>
                    <option value="">-- Choose Shipment --</option>
                    {shipments.map(s => <option key={s.shipmentNumber} value={s.shipmentNumber}>{s.shipmentNumber}</option>)}
                </select>

                <button type="submit" className="md:col-span-3 bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-lg shadow-sm transition-all">
                    {editingId ? 'Apply Update Modifications' : 'Commit Entry Registration'}
                </button>
            </form>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-600 font-semibold text-sm">
                        <tr>
                            <th className="p-4">Code</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Quantity</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Supplier</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 text-slate-700 text-sm">
                        {deliveries.map((item) => (
                            <tr key={item.deliveryCode} className="hover:bg-slate-50/70 transition-colors">
                                <td className="p-4 font-mono font-bold text-slate-900">{item.deliveryCode}</td>
                                <td className="p-4">{item.deliveryDate.substring(0, 10)}</td>
                                <td className="p-4 font-medium">{item.quantityDelivered} units</td>
                                <td className="p-4">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${item.deliveryStatus === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                                        {item.deliveryStatus}
                                    </span>
                                </td>
                                <td className="p-4 text-slate-500">{item.supplierName || 'Unassigned'}</td>
                                <td className="p-4 space-x-2">
                                    <button onClick={() => handleEdit(item)} className="text-blue-600 hover:text-blue-800 font-medium">Edit</button>
                                    <button onClick={() => handleDelete(item.deliveryCode)} className="text-red-600 hover:text-red-800 font-medium">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}