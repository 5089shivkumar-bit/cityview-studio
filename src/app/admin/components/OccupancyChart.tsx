"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';

interface OccupancyChartProps {
    metrics: {
        bookedDays: number;
        totalDaysInMonth: number;
    };
}

export default function OccupancyChart({ metrics }: OccupancyChartProps) {
    const data = [
        { name: 'Booked', value: metrics.bookedDays, color: '#ff385c' },
        { name: 'Available', value: metrics.totalDaysInMonth - metrics.bookedDays, color: '#ebebeb' },
    ];

    return (
        <div className="bg-white p-6 rounded-2xl shadow-airbnb-soft border border-airbnb-light">
            <h3 className="text-lg font-bold text-airbnb-black mb-6">Occupancy Distribution</h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} layout="vertical" margin={{ left: -20, right: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                        <XAxis type="number" hide />
                        <YAxis type="category" dataKey="name" stroke="#717171" fontSize={12} />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            cursor={{ fill: '#f8f8f8' }}
                        />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={40}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff385c]"></div>
                    <span className="text-airbnb-gray">Booked Days</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ebebeb]"></div>
                    <span className="text-airbnb-gray">Available Days</span>
                </div>
            </div>
        </div>
    );
}
