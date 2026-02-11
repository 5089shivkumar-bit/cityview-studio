"use client";

import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
    label: string;
    value: string | number;
    icon: LucideIcon;
    trend?: {
        value: string;
        isUp: boolean;
    };
    color: 'blue' | 'red' | 'green' | 'yellow';
}

const colorMap = {
    blue: 'bg-blue-50 text-blue-600 shadow-blue-100/50',
    red: 'bg-red-50 text-red-600 shadow-red-100/50',
    green: 'bg-green-50 text-green-600 shadow-green-100/50',
    yellow: 'bg-yellow-50 text-yellow-600 shadow-yellow-100/50',
};

export default function StatsCard({ label, value, icon: Icon, trend, color }: StatsCardProps) {
    return (
        <div className="bg-white p-8 rounded-3xl border border-airbnb-light shadow-airbnb-soft hover:shadow-airbnb transition-all duration-300 group">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-[13px] font-extrabold uppercase tracking-widest text-airbnb-gray mb-2">{label}</p>
                    <h3 className="text-3xl font-extrabold text-airbnb-black tracking-tight">{value}</h3>

                    {trend && (
                        <div className={`mt-3 flex items-center text-xs font-bold ${trend.isUp ? 'text-green-600' : 'text-red-500'}`}>
                            <span className="bg-white px-1.5 py-0.5 rounded shadow-sm mr-2 border border-current opacity-80">
                                {trend.isUp ? '↑' : '↓'} {trend.value}
                            </span>
                            <span className="text-airbnb-gray font-semibold">vs last month</span>
                        </div>
                    )}
                </div>

                <div className={`p-3 rounded-xl shadow-sm ${colorMap[color]}`}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>
        </div>
    );
}
