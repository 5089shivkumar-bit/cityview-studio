"use client";

import { useState } from 'react';
import { format } from 'date-fns';
import { supabase } from '@/lib/supabase';
import {
    CheckCircle2,
    XCircle,
    Trash2,
    MoreVertical,
    User,
    Phone,
    Calendar,
    MessageSquare
} from 'lucide-react';

interface Booking {
    id: number;
    name: string;
    check_in: string;
    check_out: string;
    guests: number;
    phone: string;
    email: string | null;
    message: string | null;
    status: string;
    total_price: number;
    created_at: string;
}

interface BookingTableProps {
    initialBookings: Booking[];
}

export default function BookingsTable({ initialBookings }: BookingTableProps) {
    const [bookings, setBookings] = useState<Booking[]>(initialBookings);
    const [isUpdating, setIsUpdating] = useState<number | null>(null);

    const updateStatus = async (id: number, newStatus: string) => {
        setIsUpdating(id);
        try {
            const { error } = await supabase
                .from('bookings')
                .update({ status: newStatus })
                .eq('id', id);

            if (error) throw error;

            setBookings(prev => prev.map(b =>
                b.id === id ? { ...b, status: newStatus } : b
            ));
        } catch (error: any) {
            alert('Failed to update status: ' + error.message);
        } finally {
            setIsUpdating(null);
        }
    };

    const deleteBooking = async (id: number) => {
        if (!confirm('Are you sure you want to delete this booking?')) return;

        setIsUpdating(id);
        try {
            const { error } = await supabase
                .from('bookings')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setBookings(prev => prev.filter(b => b.id !== id));
        } catch (error: any) {
            alert('Failed to delete booking: ' + error.message);
        } finally {
            setIsUpdating(null);
        }
    };

    const getStatusStyle = (status: string) => {
        switch (status.toUpperCase()) {
            case 'CONFIRMED':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'CANCELED':
                return 'bg-red-100 text-red-700 border-red-200';
            default:
                return 'bg-yellow-100 text-yellow-700 border-yellow-200';
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-airbnb-light shadow-airbnb-soft overflow-hidden">
            <div className="p-6 border-b border-airbnb-light flex items-center justify-between bg-gray-50/50">
                <h2 className="text-lg font-bold text-airbnb-black flex items-center gap-2">
                    Recent Bookings
                    <span className="text-xs font-normal bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
                        {bookings.length} Total
                    </span>
                </h2>
                <div className="flex gap-2">
                    {/* Filters placeholder */}
                    <button className="text-sm px-4 py-2 bg-white border border-airbnb-light rounded-lg hover:bg-gray-50 transition-colors">
                        Filter
                    </button>
                    <button className="text-sm px-4 py-2 bg-white border border-airbnb-light rounded-lg hover:bg-gray-50 transition-colors">
                        Export
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100/50 text-airbnb-black text-[13px] font-extrabold uppercase tracking-widest border-b border-airbnb-light">
                            <th className="px-8 py-5">Guest Information</th>
                            <th className="px-8 py-5">Stay Dates</th>
                            <th className="px-8 py-5 text-center">Occupants</th>
                            <th className="px-8 py-5">Contact Details</th>
                            <th className="px-8 py-5">Booking Status</th>
                            <th className="px-8 py-5 text-right whitespace-nowrap">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-airbnb-light text-sm">
                        {bookings.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-airbnb-gray italic text-lg opacity-50">
                                    No bookings found.
                                </td>
                            </tr>
                        ) : (
                            bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-airbnb-black border border-airbnb-light group-hover:bg-white group-hover:shadow-sm transition-all">
                                                <User className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="font-extrabold text-airbnb-black text-[15px] mb-0.5">{booking.name}</p>
                                                <p className="text-[12px] text-airbnb-gray font-medium">
                                                    Reserved {format(new Date(booking.created_at), 'MMM d, h:mm a')}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-1.5 text-airbnb-black font-medium">
                                                <Calendar className="w-3.5 h-3.5 text-airbnb-gray" />
                                                <span>{format(new Date(booking.check_in), 'MMM d')} - {format(new Date(booking.check_out), 'MMM d')}</span>
                                            </div>
                                            <p className="text-xs text-airbnb-gray pl-5">
                                                {format(new Date(booking.check_in), 'yyyy')}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center justify-center w-7 h-7 bg-gray-100 rounded-lg text-airbnb-black font-bold">
                                            {booking.guests}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-1.5 text-airbnb-black">
                                                <Phone className="w-3.5 h-3.5 text-airbnb-gray" />
                                                <span>{booking.phone}</span>
                                            </div>
                                            {booking.message && (
                                                <div className="flex items-center gap-1.5 text-xs text-airbnb-gray italic truncate max-w-[150px]" title={booking.message}>
                                                    <MessageSquare className="w-3 h-3 flex-shrink-0" />
                                                    <span>{booking.message}</span>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusStyle(booking.status)}`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => updateStatus(booking.id, 'CONFIRMED')}
                                                disabled={isUpdating === booking.id || booking.status === 'CONFIRMED'}
                                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-30"
                                                title="Confirm"
                                            >
                                                <CheckCircle2 className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => updateStatus(booking.id, 'CANCELED')}
                                                disabled={isUpdating === booking.id || booking.status === 'CANCELED'}
                                                className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-30"
                                                title="Cancel"
                                            >
                                                <XCircle className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => deleteBooking(booking.id)}
                                                disabled={isUpdating === booking.id}
                                                className="p-2 text-airbnb-gray hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-30"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
