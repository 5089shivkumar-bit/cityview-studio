"use client";

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import AdminHeader from './components/AdminHeader';
import StatsCard from './components/StatsCard';
import BookingsTable from './components/BookingsTable';
import MonthlyReport from './components/MonthlyReport';
import Sidebar from './components/Sidebar';
import {
    BarChart3,
    CalendarCheck,
    CalendarClock,
    Users
} from 'lucide-react';

export default function AdminPage() {
    const searchParams = useSearchParams();
    const currentView = searchParams.get('view') || 'dashboard';

    const [password, setPassword] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [bookings, setBookings] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'admin123') {
            setIsAuthenticated(true);
            setError(null);
        } else {
            setError('Incorrect password. Please try again.');
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchBookings();
        }
    }, [isAuthenticated]);

    async function fetchBookings() {
        setIsLoading(true);
        const { data, error: fetchError } = await supabase
            .from('bookings')
            .select('*')
            .order('created_at', { ascending: false });

        if (fetchError) {
            console.error('Error fetching bookings:', fetchError);
            setError('Failed to load bookings from database.');
        } else {
            setBookings(data || []);
        }
        setIsLoading(false);
    }

    // Calculate stats
    const totalBookings = bookings.length;
    const totalGuests = bookings.reduce((acc, curr) => acc + (curr.guests || 0), 0);
    const today = new Date().toISOString().split('T')[0];
    const todayCheckins = bookings.filter(b => b.check_in === today).length;
    const upcomingCheckouts = bookings.filter(b => {
        const checkOutDate = new Date(b.check_out);
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return checkOutDate >= new Date() && checkOutDate <= tomorrow;
    }).length;

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded-3xl shadow-airbnb border border-airbnb-light max-w-md w-full">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-16 h-16 bg-airbnb-red rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-red-100">
                            <span className="text-white font-bold text-3xl">C</span>
                        </div>
                        <h1 className="text-2xl font-bold text-airbnb-black">Admin Access</h1>
                        <p className="text-airbnb-gray text-center mt-2">Enter your password to manage the dashboard</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Admin Password"
                                className="w-full px-5 py-4 bg-gray-50 border border-airbnb-light rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-center text-lg"
                                autoFocus
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-4 bg-airbnb-black text-white font-bold rounded-xl hover:bg-black transition-all shadow-md active:scale-[0.98]"
                        >
                            Access Dashboard
                        </button>
                    </form>

                    {error && (
                        <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium text-center border border-red-100 animate-pulse">
                            {error}
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <>
            <AdminHeader title={currentView === 'reports' ? 'Monthly Reports' : 'Dashboard Overview'} />

            <main className="flex-1 p-8 space-y-8 overflow-y-auto max-w-[1600px] mx-auto w-full">
                {currentView === 'reports' ? (
                    <MonthlyReport bookings={bookings} />
                ) : currentView === 'bookings' ? (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-bold text-airbnb-black">Bookings List</h1>
                        </div>
                        <div className="bg-white rounded-3xl shadow-airbnb-soft border border-airbnb-light overflow-hidden">
                            <BookingsTable initialBookings={bookings} />
                        </div>
                    </div>
                ) : currentView === 'guests' ? (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-bold text-airbnb-black">Guests Database</h1>
                        </div>
                        <div className="bg-white rounded-3xl shadow-airbnb-soft border border-airbnb-light overflow-hidden p-16 text-center">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Users className="w-10 h-10 text-airbnb-gray opacity-30" />
                            </div>
                            <h2 className="text-xl font-bold text-airbnb-black mb-2">Guest Statistics Dashboard</h2>
                            <p className="text-airbnb-gray max-w-sm mx-auto">Detailed guest management features are currently integrated within the <span className="font-semibold">Bookings</span> and <span className="font-semibold">Reports</span> views.</p>
                            <button
                                onClick={() => window.location.href = '/admin?view=bookings'}
                                className="mt-8 px-6 py-3 bg-airbnb-red text-white font-bold rounded-xl hover:bg-black transition-all shadow-md active:scale-95"
                            >
                                View All Guest Bookings
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            <StatsCard
                                label="Total Bookings"
                                value={totalBookings}
                                icon={BarChart3}
                                color="blue"
                                trend={{ value: '12%', isUp: true }}
                            />
                            <StatsCard
                                label="Today's Check-ins"
                                value={todayCheckins}
                                icon={CalendarCheck}
                                color="green"
                            />
                            <StatsCard
                                label="Upcoming Check-outs"
                                value={upcomingCheckouts}
                                icon={CalendarClock}
                                color="red"
                            />
                            <StatsCard
                                label="Total Guests"
                                value={totalGuests}
                                icon={Users}
                                color="yellow"
                                trend={{ value: '5%', isUp: false }}
                            />
                        </div>

                        {/* Main Content Area */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-extrabold text-airbnb-black tracking-tight">Recent Activity Overview</h2>
                            </div>

                            {isLoading && bookings.length === 0 ? (
                                <div className="bg-white p-24 rounded-3xl border border-airbnb-light shadow-airbnb-soft flex flex-col items-center justify-center space-y-6">
                                    <div className="w-14 h-14 border-4 border-gray-100 border-t-airbnb-red rounded-full animate-spin"></div>
                                    <p className="text-airbnb-gray font-bold tracking-wide">Syncing data from Supabase...</p>
                                </div>
                            ) : (
                                <div className="bg-white rounded-3xl shadow-airbnb-soft border border-airbnb-light overflow-hidden">
                                    <BookingsTable initialBookings={bookings} />
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}
