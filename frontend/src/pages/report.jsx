// src/pages/Reports.jsx
import React, { useState, useEffect } from 'react';
import API from './api';

export default function Reports() {
    const [timeframe, setTimeframe] = useState('daily');
    const [reportData, setReportData] = useState({ summary: { count: 0, itemsMoved: 0, statuses: [] }, data: [] });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchReport();
    }, [timeframe]);

    const fetchReport = async () => {
        setLoading(true);
        try {
            const res = await API.get(`/reports?timeframe=${timeframe}`);
            setReportData(res.data);
        } catch (err) {
            console.error('Failed to query metrics pipeline', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header and Filter Control Row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Supply Chain Analytics</h2>
                    <p className="text-sm text-slate-500">Real-time logistics evaluation and audits</p>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
                    {['daily', 'weekly', 'monthly'].map((t) => (
                        <button
                            key={t}
                            onClick={() => setTimeframe(t)}
                            className={`flex-1 sm:flex-initial px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                                timeframe === t 
                                ? 'bg-white text-slate-900 shadow-sm' 
                                : 'text-slate-500 hover:text-slate-900'
                            }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="text-center py-12 font-medium text-slate-500">Aggregating tracking logs...</div>
            ) : (
                <>
                    {/* Bento Grid Metrics Display Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Deliveries processed</span>
                            <h4 className="text-4xl font-black text-slate-900 mt-2">{reportData.summary.count}</h4>
                            <p className="text-xs text-emerald-600 font-medium mt-2">Active logging instances</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Items Distributed</span>
                            <h4 className="text-4xl font-black text-slate-900 mt-2">{reportData.summary.itemsMoved.toLocaleString()}</h4>
                            <p className="text-xs text-slate-500 mt-2">Cumulative units moved</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status Dispersal Matrix</span>
                            <div className="space-y-1.5 mt-2">
                                {reportData.summary.statuses.length === 0 ? (
                                    <span className="text-sm text-slate-400 block">No activity recorded</span>
                                ) : (
                                    reportData.summary.statuses.map((s, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span className="text-slate-600 font-medium">{s.deliveryStatus || 'Pending'}</span>
                                            <span className="font-bold text-slate-900">{s.count}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Detailed Filtered Table Layout Viewport */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100">
                            <h3 className="font-bold text-slate-800">Filtered Delivery Ledger Records</h3>
                        </div>
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-slate-50 text-slate-500 font-bold text-xs uppercase tracking-wider border-b border-slate-100">
                                <tr>
                                    <th className="p-4">Delivery Code</th>
                                    <th className="p-4">Date Logged</th>
                                    <th className="p-4">Quantity</th>
                                    <th className="p-4">Supplier Profile</th>
                                    <th className="p-4">Status Check</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-slate-700 text-sm">
                                {reportData.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-slate-400 font-medium">No tracking entries match selected criteria.</td>
                                    </tr>
                                ) : (
                                    reportData.data.map((row) => (
                                        <tr key={row.deliveryCode} className="hover:bg-slate-50/50">
                                            <td className="p-4 font-mono font-bold text-slate-900">{row.deliveryCode}</td>
                                            <td className="p-4">{row.deliveryDate.substring(0, 10)}</td>
                                            <td className="p-4 font-semibold">{row.quantityDelivered} units</td>
                                            <td className="p-4 text-slate-500">{row.supplierName}</td>
                                            <td className="p-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${row.deliveryStatus === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                                                    {row.deliveryStatus}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}