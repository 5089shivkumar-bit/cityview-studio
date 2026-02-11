"use client";

import { LucideIcon } from 'lucide-react';

interface ReportStatsCardProps {
    label: string;
    value: string | number;
    icon: LucideIcon;
    color: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'yellow';
    subtitle?: string;
}

const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-100',
};

const iconColorMap = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    purple: 'bg-purple-600',
    orange: 'bg-orange-600',
    red: 'bg-red-600',
    yellow: 'bg-yellow-600',
};

export default function ReportStatsCard({ label, value, icon: Icon, color, subtitle }: ReportStatsCardProps) {
    return (
        <div className={`p-6 rounded-2xl border ${colorMap[color]} shadow-sm hover:shadow-md transition-all`}>
            <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg text-white ${iconColorMap[color]}`}>
                    <Icon className="w-5 h-5" />
                </div>
            </div>
            <div>
                <p className="text-airbnb-gray text-sm font-medium">{label}</p>
                <h3 className="text-2xl font-bold text-airbnb-black mt-1">{value}</h3>
                {subtitle && <p className="text-xs mt-1 opacity-80">{subtitle}</p>}
            </div>
        </div>
    );
}
