"use client";

import { useState, useMemo } from 'react';
import ReportStatsCard from '@/app/admin/components/ReportStatsCard';
import OccupancyChart from '@/app/admin/components/OccupancyChart';
import ExportButtons from '@/app/admin/components/ExportButtons';
import BookingsTable from './BookingsTable';
import {
    Calendar,
    CheckCircle2,
    Users,
    Percent,
    ArrowUpDown
} from 'lucide-react';

interface Booking {
    id: number;
    name: string;
    phone: string;
    check_in: string;
    check_out: string;
    guests: number;
    status: string;
    email: string | null;
    message: string | null;
    total_price: number;
    created_at: string;
}

interface MonthlyReportProps {
    bookings: Booking[];
}

export default function MonthlyReport({ bookings }: MonthlyReportProps) {
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const filteredBookings = useMemo(() => {
        const startDate = new Date(selectedYear, selectedMonth, 1);
        const endDate = new Date(selectedYear, selectedMonth + 1, 0);

        return bookings.filter(booking => {
            const checkIn = new Date(booking.check_in);
            const checkOut = new Date(booking.check_out);
            return (checkIn <= endDate && checkOut >= startDate);
        });
    }, [bookings, selectedMonth, selectedYear]);

    const metrics = useMemo(() => {
        const totalDaysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
        const monthStart = new Date(selectedYear, selectedMonth, 1);
        const monthEnd = new Date(selectedYear, selectedMonth + 1, 0);

        let bookedDays = 0;
        const bookedDates = new Set();

        filteredBookings.forEach(booking => {
            const checkIn = new Date(booking.check_in);
            const checkOut = new Date(booking.check_out);

            const start = checkIn < monthStart ? monthStart : checkIn;
            const end = checkOut > monthEnd ? monthEnd : checkOut;

            for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
                bookedDates.add(d.toISOString().split('T')[0]);
            }
        });

        bookedDays = bookedDates.size;
        const occupancy = totalDaysInMonth > 0 ? (bookedDays / totalDaysInMonth) * 100 : 0;
        const totalGuests = filteredBookings.reduce((sum, b) => sum + (b.guests || 0), 0);

        return {
            totalDaysInMonth,
            bookedDays,
            occupancy: occupancy.toFixed(1),
            totalBookings: filteredBookings.length,
            totalGuests
        };
    }, [filteredBookings, selectedMonth, selectedYear]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl shadow-airbnb-soft border border-airbnb-light">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-airbnb-red" />
                        <select
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                            className="px-5 py-2.5 bg-gray-50 border border-airbnb-light rounded-xl focus:outline-none focus:ring-2 focus:ring-red-100 font-bold text-airbnb-black cursor-pointer hover:bg-white transition-colors"
                        >
                            {months.map((month, index) => (
                                <option key={month} value={index}>{month}</option>
                            ))}
                        </select>
                        <select
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                            className="px-5 py-2.5 bg-gray-50 border border-airbnb-light rounded-xl focus:outline-none focus:ring-2 focus:ring-red-100 font-bold text-airbnb-black cursor-pointer hover:bg-white transition-colors"
                        >
                            {[2025, 2026].map(year => (
                                <option key={year} value={year}>{year}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <ExportButtons
                    bookings={filteredBookings}
                    metrics={metrics}
                    monthName={`${months[selectedMonth]} ${selectedYear}`}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <ReportStatsCard
                    label="Occupancy Rate"
                    value={`${metrics.occupancy}%`}
                    icon={Percent}
                    color="blue"
                    subtitle={`${metrics.bookedDays} / ${metrics.totalDaysInMonth} days`}
                />
                <ReportStatsCard
                    label="Total Bookings"
                    value={metrics.totalBookings}
                    icon={CheckCircle2}
                    color="green"
                />
                <ReportStatsCard
                    label="Total Guests"
                    value={metrics.totalGuests}
                    icon={Users}
                    color="purple"
                />
                <ReportStatsCard
                    label="Days Available"
                    value={metrics.totalDaysInMonth - metrics.bookedDays}
                    icon={Calendar}
                    color="orange"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <OccupancyChart metrics={metrics} />
                <div className="bg-white p-8 rounded-3xl shadow-airbnb-soft border border-airbnb-light">
                    <h3 className="text-xl font-bold text-airbnb-black mb-6 flex items-center gap-2">
                        <ArrowUpDown className="w-6 h-6 text-purple-600" />
                        Management Insights
                    </h3>
                    <div className="space-y-6">
                        <div className="flex justify-between items-center p-6 bg-gray-50 rounded-2xl border border-gray-100 italic">
                            <span className="text-airbnb-gray font-medium">Avg. Guests per Stay</span>
                            <span className="font-extrabold text-airbnb-black text-xl">
                                {metrics.totalBookings > 0 ? (metrics.totalGuests / metrics.totalBookings).toFixed(1) : 0}
                            </span>
                        </div>
                        <div className="flex justify-between items-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
                            <span className="text-airbnb-gray font-medium">Performance Level</span>
                            <span className={`px-4 py-2 rounded-xl text-sm font-extrabold tracking-wide uppercase ${parseFloat(metrics.occupancy) > 70 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                }`}>
                                {parseFloat(metrics.occupancy) > 70 ? 'High Performance' : 'Stable'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-airbnb-soft border border-airbnb-light overflow-hidden">
                <div className="p-8 border-b border-airbnb-light bg-gray-50/30">
                    <h3 className="text-xl font-bold text-airbnb-black">Bookings for {months[selectedMonth]} {selectedYear}</h3>
                </div>
                <BookingsTable initialBookings={filteredBookings} />
            </div>
        </div>
    );
}
