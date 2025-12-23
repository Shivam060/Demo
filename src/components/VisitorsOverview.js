"use client";

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);
import React from "react";
import Image from "next/image";

const VisitorsOverview = () => {
    const countries = [
        { name: "United States", code: "us", value: "35.1k", percent: "70%" },
        { name: "Canada", code: "ca", value: "24.3k", percent: "55%" },
        { name: "France", code: "fr", value: "18.4k", percent: "42%" },
        { name: "Italy", code: "it", value: "12.1k", percent: "32%" },
        { name: "Australia", code: "au", value: "9.8k", percent: "25%" },
        { name: "India", code: "in", value: "6.3k", percent: "18%" },
    ];

    const customers = [
        {
            name: "Poonam Sharma",
            email: "poonam.sharma@gmail.com",
            amount: "₹367",
            image: "/img/profile-avatar.webp",
        },
        {
            name: "Shubham Jain",
            email: "shubham.jain@gmail.com",
            amount: "₹67",
            image: "/img/profile-avatar.webp",
        },
        {
            name: "Raghav Mehta",
            email: "raghav.mehta@gmail.com",
            amount: "₹3467",
            image: "/img/profile-avatar.webp",
        },
        {
            name: "Satyam Gupta",
            email: "satyam.gupta@gmail.com",
            amount: "₹2367",
            image: "/img/profile-avatar.webp",
        },
        {
            name: "Manish Jaglan",
            email: "manish.jaglan@gmail.com",
            amount: "₹367",
            image: "/img/profile-avatar.webp",
        },
        {
            name: "Keshav Saini",
            email: "keshav.saini@gmail.com",
            amount: "₹1367",
            image: "/img/profile-avatar.webp",
        },
    ];

    const data = {
        labels: ["Desktop", "Mobile", "Tablet"],
        datasets: [
            {
                data: [55, 25, 20],
                backgroundColor: ["#2563eb", "#14b8a6", "#fb923c"],
                borderWidth: 0,
                cutout: "70%",
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                backgroundColor: "#ffffff",
                titleColor: "#111827",
                bodyColor: "#111827",
                borderColor: "#e5e7eb",
                borderWidth: 1,
                padding: 10,
            },
        },
    };
    return (
        <>
            <section className="w-full">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                    <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm p-6">
                        <h2 className="text-lg font-semibold text-gray-800">United States</h2>
                        <p className="text-sm text-gray-500 mb-4">Sessions by country</p>

                        <div className="w-full h-100 relative rounded-xl overflow-hidden mb-6">
                            <Image
                                src="/img/world-map.webp"
                                alt="World map sessions"
                                fill
                                className="object-contain"
                                priority
                            />
                            <div className="absolute top-[32%] left-[22%] bg-white rounded-xl shadow-lg px-4 py-3 text-sm z-10 border border-gray-100">
                                {/* Country */}
                                <div className="flex items-center gap-2 mb-1">
                                    <Image
                                        src="https://flagcdn.com/w20/us.png"
                                        alt="United States"
                                        width={20}
                                        height={14}
                                        className="rounded-sm"
                                    />
                                    <span className="font-semibold text-gray-800">United States</span>
                                </div>

                                <p className="text-gray-600">
                                    Visitors: <span className="font-medium">35.1k</span>
                                </p>
                                <p className="text-green-600 font-medium">Change: +24%</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {countries.map((item, i) => (
                                <div key={i}>
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src={`https://flagcdn.com/w40/${item.code}.png`}
                                                alt={item.name}
                                                width={24}
                                                height={16}
                                                className="rounded-sm"
                                            />

                                            <span className="text-sm font-medium text-gray-700">{item.name}</span>
                                        </div>

                                        <span className="text-sm text-gray-500">{item.value}</span>
                                    </div>

                                    <div className="w-full h-2 bg-gray-200 rounded-full">
                                        <div className="h-2 bg-blue-600 rounded-full" style={{ width: item.percent }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Latest Customers</h3>

                            <div className="space-y-4">
                                {customers.map((user, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between pb-4 border-b border-gray-200 last:border-b-0"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="relative w-9 h-9 rounded-full overflow-hidden bg-gray-200">
                                                <Image src={user.image} alt={user.name} fill className="object-cover" />
                                            </div>

                                            <div>
                                                <p className="text-sm font-medium text-gray-800">{user.name}</p>
                                                <p className="text-xs text-gray-500">{user.email}</p>
                                            </div>
                                        </div>

                                        <span className="text-sm font-semibold text-gray-800">{user.amount}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Sessions by device</h3>

                            <div className="flex justify-center">
                                <div className="w-40 h-40">
                                    <Doughnut data={data} options={options} />
                                </div>
                            </div>

                            <div className="flex justify-center gap-6 mt-6 text-sm">
                                <span className="flex items-center gap-2 text-gray-800">
                                    <span className="w-3 h-3 bg-blue-600 rounded-full" />
                                    Desktop
                                </span>
                                <span className="flex items-center gap-2 text-gray-800">
                                    <span className="w-3 h-3 bg-teal-500 rounded-full" />
                                    Mobile
                                </span>
                                <span className="flex items-center gap-2 text-gray-800">
                                    <span className="w-3 h-3 bg-orange-400 rounded-full" />
                                    Tablet
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default VisitorsOverview;
