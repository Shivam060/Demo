"use client";

import React, { useState } from "react";

const CompanyTransactions = [
    {
        id: 1,
        name: "Silverline Solutions Pvt. Ltd.",
        type: "Payment received from",
        date: "Sep 14, 2025",
        amount: "₹42,750",
        status: "Completed",
        statusColor: "bg-green-100 text-green-800",
    },
    {
        id: 2,
        name: "ExportHub Global",
        type: "Refund issued to",
        date: "Sep 13, 2025",
        amount: "-₹6,300",
        status: "Completed",
        statusColor: "bg-green-100 text-green-800",
    },
    {
        id: 3,
        name: "BluePeak Industries",
        type: "Payment failed from",
        date: "Sep 12, 2025",
        amount: "₹3,950",
        status: "Failed",
        statusColor: "bg-red-100 text-red-800",
    },
    {
        id: 4,
        name: "NorthEdge Consulting",
        type: "Advance payment from",
        date: "Sep 11, 2025",
        amount: "₹1,18,000",
        status: "Processing",
        statusColor: "bg-yellow-100 text-yellow-800",
    },
    {
        id: 5,
        name: "UrbanNest Traders",
        type: "Payment received from",
        date: "Sep 10, 2025",
        amount: "₹9,850",
        status: "Completed",
        statusColor: "bg-green-100 text-green-800",
    },
    {
        id: 6,
        name: "VertexCore Technologies",
        type: "Payment received from",
        date: "Sep 09, 2025",
        amount: "₹27,400",
        status: "Completed",
        statusColor: "bg-green-100 text-green-800",
    },
    {
        id: 7,
        name: "GreenField Supplies",
        type: "Payment cancelled from",
        date: "Sep 08, 2025",
        amount: "₹2,100",
        status: "Cancelled",
        statusColor: "bg-red-100 text-red-800",
    },
    {
        id: 8,
        name: "SummitWave Corp.",
        type: "Payment received from",
        date: "Sep 07, 2025",
        amount: "₹65,000",
        status: "Completed",
        statusColor: "bg-green-100 text-green-800",
    },
    {
        id: 9,
        name: "Ironclad Logistics",
        type: "Payment received from",
        date: "Sep 06, 2025",
        amount: "₹14,600",
        status: "Completed",
        statusColor: "bg-green-100 text-green-800",
    },
    {
        id: 10,
        name: "Vendor Payout – Cloud Services",
        type: "Payment sent to",
        date: "Sep 05, 2025",
        amount: "-₹19,500",
        status: "Completed",
        statusColor: "bg-green-100 text-green-800",
    },
];

const Transaction = () => {
    const [open, setOpen] = useState(false);

    return (
        <div className="bg-gray-50 mt-2 rounded-xl">
            <div className="rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-2.5 flex justify-between items-center border-b border-gray-100">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Transactions</h2>
                        <p className="text-sm text-gray-500">This is a list of latest transactions.</p>
                    </div>

                    <button
                        onClick={() => setOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition active:scale-95"
                    >
                        <span>▲</span>
                        Show all data
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-xs uppercase text-gray-500 font-semibold">
                                <th className="px-6 py-4">Transaction</th>
                                <th className="px-6 py-4">Date & Time</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {CompanyTransactions.slice(0, 6).map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {item.type} <span className="font-bold text-gray-900">{item.name}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{item.date}</td>
                                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{item.amount}</td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${item.statusColor}`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {/* Modal Starting */}
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                    <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm" onClick={() => setOpen(false)} />

                    {/* Show All Data Modal */}
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white">
                            <h3 className="text-xl font-bold text-gray-900">All Transactions</h3>
                            <button
                                onClick={() => setOpen(false)}
                                className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="overflow-auto p-2">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50 text-xs uppercase text-gray-500 font-semibold sticky top-0">
                                        <th className="px-6 py-4">Transaction</th>
                                        <th className="px-6 py-4">Date & Time</th>
                                        <th className="px-6 py-4">Amount</th>
                                        <th className="px-6 py-4">Status</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {CompanyTransactions.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {item.type} <span className="font-bold text-gray-900">{item.name}</span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{item.date}</td>
                                            <td className="px-6 py-4 text-sm font-bold text-gray-900">{item.amount}</td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-medium ${item.statusColor}`}
                                                >
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="p-4 border-t border-gray-100 flex justify-end bg-gray-50">
                            <button
                                onClick={() => setOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Transaction;
