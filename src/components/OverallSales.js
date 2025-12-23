"use client";

import { ArrowUp } from "lucide-react";
import React, { useState } from "react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { ChevronLeft, ChevronRight } from "lucide-react";

const salesData = [
    { time: "10:00AM", sales: 60, profit: 40 },
    { time: "12:00PM", sales: 90, profit: 60 },
    { time: "2:00PM", sales: 130, profit: 90 },
    { time: "4:00PM", sales: 80, profit: 55 },
    { time: "6:00PM", sales: 110, profit: 75 },
    { time: "8:00PM", sales: 95, profit: 65 },
];

const visitorsData = [
    { time: "10:00AM", visitors: 85 },
    { time: "12:00PM", visitors: 164 },
    { time: "2:00PM", visitors: 254 },
    { time: "4:00PM", visitors: 140 },
    { time: "6:00PM", visitors: 200 },
    { time: "8:00PM", visitors: 250 },
];

const overallImage = [
    "/img/overallsales/trading.webp",
    "/img/overallsales/trading-1.webp",
    "/img/overallsales/trading-2.webp",
];

const OverallSales = () => {
    const [current, setCurrent] = useState(0);

    const prevSlide = () => {
        if (current === 0) {
            setCurrent(overallImage.length - 1);
        } else {
            setCurrent(current - 1);
        }
    };

    const nextSlide = () => {
        if (current === overallImage.length - 1) {
            setCurrent(0);
        } else {
            setCurrent(current + 1);
        }
    };

    return (
        <section className="py-2">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                <div className="bg-white rounded-2xl p-3 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-500">₹45,897</h3>
                            <p className="text-sm text-gray-500">Today Sales</p>
                        </div>
                        <span className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                            4.3%
                            <ArrowUp size={14} />
                        </span>
                    </div>

                    <div className="h-80 mt-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={salesData} barGap={4}>
                                <XAxis dataKey="time" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                                <Tooltip cursor={false} contentStyle={{ color: "#4b5563" }} />
                                <Bar dataKey="sales" fill="#2563eb" radius={[10, 10, 10, 10]} barSize={10} />
                                <Bar dataKey="profit" fill="#fdba74" radius={[10, 10, 10, 10]} barSize={10} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-500">6,438</h3>
                            <p className="text-sm text-gray-500">Today visitors</p>
                        </div>
                        <span className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                            4.3%
                            <ArrowUp size={14} />
                        </span>
                    </div>

                    <div className="relative h-80 mt-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={visitorsData}>
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                                <Tooltip contentStyle={{ color: "#4b5563" }} />
                                <Line
                                    type="monotone"
                                    dataKey="visitors"
                                    stroke="#2563eb"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: "#2563eb" }}
                                    activeDot={{ r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden shadow-sm h-full">
                    <img
                        src={overallImage[current]}
                        alt="Dashboard"
                        className="w-full h-full object-cover transition-all duration-500"
                    />

                    <button
                        onClick={prevSlide}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow hover:bg-white transition"
                    >
                        <ChevronLeft className="w-5 h-5 text-gray-800" />
                    </button>

                    <button
                        onClick={nextSlide}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow hover:bg-white transition"
                    >
                        <ChevronRight className="w-5 h-5 text-gray-800" />
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {overallImage.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrent(index)}
                                className={`w-2 h-2 rounded-full transition ${
                                    current === index ? "bg-blue-600" : "bg-white/70"
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OverallSales;
