"use client";

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, TrendingUp, Briefcase, Search, Activity } from 'lucide-react';

export default function Dashboard() {
    const [ticker, setTicker] = useState('MSFT');
    const [loading, setLoading] = useState(false);
    const [report, setReport] = useState<any>(null);
    const [error, setError] = useState('');

    const runAnalysis = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`http://localhost:8000/api/analyze/${ticker}`);
            if (!res.ok) throw new Error("Failed to fetch data. Check if backend is running.");
            const data = await res.json();
            setReport(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans p-6">

            {/* Header & Search */}
            <div className="max-w-6xl mx-auto mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 tracking-tight flex items-center">
                        <Activity className="mr-3 text-blue-600" /> Corporate Finance Autopilot
                    </h1>
                    <p className="text-slate-500 mt-1">AI-driven financial reasoning and strategic advisory.</p>
                </div>

                <div className="flex gap-2">
                    <input
                        type="text"
                        value={ticker}
                        onChange={(e) => setTicker(e.target.value.toUpperCase())}
                        placeholder="Enter Ticker (e.g. MSFT)"
                        className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono uppercase"
                    />
                    <button
                        onClick={runAnalysis}
                        disabled={loading}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium shadow-sm hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center"
                    >
                        {loading ? 'Analyzing...' : <><Search className="w-4 h-4 mr-2" /> Run Model</>}
                    </button>
                </div>
            </div>

            {/* Error State */}
            {error && (
                <div className="max-w-6xl mx-auto mb-8 text-red-600 bg-red-50 p-4 rounded-lg border border-red-200">
                    {error}
                </div>
            )}

            {/* Report Payload */}
            {report && (
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Company Profile */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <h2 className="text-2xl font-bold">{report.company.company_name}</h2>
                                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded border border-blue-200">
                  {report.company.ticker}
                </span>
                            </div>
                            <p className="text-sm text-gray-500 mb-4 flex items-center">
                                <Briefcase className="w-4 h-4 mr-1" /> {report.company.sector}
                            </p>
                            <div className="bg-slate-50 p-4 rounded-lg text-sm text-slate-700 leading-relaxed border border-slate-100">
                                {report.company.business_summary}
                            </div>

                            <div className="mt-6">
                                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Data Confidence</h3>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${report.confidence_score}%` }}></div>
                                </div>
                                <p className="text-xs text-right mt-1 text-gray-500">{report.confidence_score}/100 based on public filings</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Model & Advisory */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Charting Widget */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <h3 className="text-xl font-bold mb-6 flex items-center">
                                <TrendingUp className="mr-2 text-green-600" /> Forward Revenue Scenarios
                            </h3>
                            <div className="h-72 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={report.forecasts} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                        <XAxis dataKey="scenario_name" axisLine={false} tickLine={false} />
                                        <YAxis tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`} axisLine={false} tickLine={false} />
                                        <Tooltip cursor={{fill: '#f3f4f6'}} formatter={(value: number) => `$${(value / 1000000).toFixed(2)}M`} />
                                        <Legend />
                                        <Bar dataKey="projected_revenue" name="Projected Revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="projected_ebitda" name="Projected EBITDA" fill="#10b981" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* AI Strategic Advisory */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <h3 className="text-xl font-bold mb-4">AI Strategic Advisory</h3>
                            <ul className="space-y-3">
                                {report.strategic_advisory.map((point: string, idx: number) => (
                                    <li key={idx} className="flex items-start">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                      {idx + 1}
                    </span>
                                        <p className="text-slate-700 leading-relaxed">{point}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}