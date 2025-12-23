"use client";

import { Info } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const salesData = [
    { date: "01 Apr", templates: 45000, hosting: 90000 },
    { date: "02 Apr", templates: 81000, hosting: 70000 },
    { date: "03 Apr", templates: 60000, hosting: 150000 },
    { date: "04 Apr", templates: 160000, hosting: 120000 },
    { date: "05 Apr", templates: 140000, hosting: 50000 },
    { date: "06 Apr", templates: 190000, hosting: 95000 },
    { date: "07 Apr", templates: 110000, hosting: 55000 },
];

const Sales = () => {
    return (
        <section className="bg-white rounded-xl border p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-gray-800">Sales</h2>
                    <Info size={16} className="text-gray-400" />
                </div>

                <div className="flex border rounded-lg overflow-hidden text-sm">
                    <button className="px-4 py-1.5 text-gray-500 hover:bg-gray-100">Year</button>
                    <button className="px-4 py-1.5 text-gray-500 hover:bg-gray-100">Month</button>
                    <button className="px-4 py-1.5 bg-blue-600 text-white">Day</button>
                </div>
            </div>

            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" />
                        <YAxis tickFormatter={(value) => `${value / 1000}K`} />
                        <Tooltip formatter={(value) => `₹${value / 1000}k`} />

                        <Line
                            type="monotone"
                            dataKey="templates"
                            stroke="#2563eb"
                            strokeWidth={3}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                        />

                        <Line
                            type="monotone"
                            dataKey="hosting"
                            stroke="#fdba74"
                            strokeWidth={3}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
};

export default Sales;
