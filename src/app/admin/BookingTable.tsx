"use client";

import { useState } from 'react';
import { format } from 'date-fns';
import { supabase } from '@/lib/supabase';
import styles from './admin.module.css';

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

export default function BookingTable({ initialBookings }: BookingTableProps) {
    const [bookings, setBookings] = useState<Booking[]>(initialBookings);
    const [isUpdating, setIsUpdating] = useState<number | null>(null);

    // Update the status of a specific booking (Confirm/Cancel)
    const updateStatus = async (id: number, newStatus: string) => {
        setIsUpdating(id);
        try {
            const { error } = await supabase
                .from('bookings')
                .update({ status: newStatus })
                .eq('id', id);

            if (error) throw error;

            // Optimistically update the UI to reflect the change for a seamless admin experience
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

    return (
        <div className={styles.tableContainer}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th className={styles.th}>Full Name</th>
                        <th className={styles.th}>Check-In</th>
                        <th className={styles.th}>Check-Out</th>
                        <th className={styles.th}>Guests</th>
                        <th className={styles.th}>Phone</th>
                        <th className={styles.th}>Email</th>
                        <th className={styles.th}>Message</th>
                        <th className={styles.th}>Status</th>
                        <th className={styles.th}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.length === 0 ? (
                        <tr>
                            <td colSpan={9} className={styles.empty}>No bookings found.</td>
                        </tr>
                    ) : (
                        bookings.map((booking) => (
                            <tr key={booking.id} className={styles.row}>
                                <td className={styles.td}>
                                    <div style={{ fontWeight: 600 }}>{booking.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                                        Booked on {format(new Date(booking.created_at), 'MMM d, h:mm a')}
                                    </div>
                                </td>
                                <td className={styles.td}>{format(new Date(booking.check_in), 'MMM d, yyyy')}</td>
                                <td className={styles.td}>{format(new Date(booking.check_out), 'MMM d, yyyy')}</td>
                                <td className={styles.td}>{booking.guests}</td>
                                <td className={styles.td}>{booking.phone}</td>
                                <td className={styles.td}>
                                    <div style={{ fontSize: '0.75rem' }}>{booking.email || '-'}</div>
                                </td>
                                <td className={styles.td}>
                                    <div style={{ maxWidth: '150px', fontSize: '0.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={booking.message || ''}>
                                        {booking.message || '-'}
                                    </div>
                                </td>
                                <td className={styles.td}>
                                    <span className={`${styles.statusBadge} ${styles['status_' + booking.status.toLowerCase()]}`}>
                                        {booking.status}
                                    </span>
                                </td>
                                <td className={styles.td}>
                                    <div className={styles.actions}>
                                        <button
                                            onClick={() => updateStatus(booking.id, 'CONFIRMED')}
                                            disabled={isUpdating === booking.id || booking.status === 'CONFIRMED'}
                                            className={`${styles.button} ${styles.confirmButton}`}
                                            title="Confirm Booking"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        </button>
                                        <button
                                            onClick={() => updateStatus(booking.id, 'CANCELED')}
                                            disabled={isUpdating === booking.id || booking.status === 'CANCELED'}
                                            className={`${styles.button} ${styles.cancelButton}`}
                                            title="Cancel Booking"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                                        </button>
                                        <button
                                            onClick={() => deleteBooking(booking.id)}
                                            disabled={isUpdating === booking.id}
                                            className={`${styles.button} ${styles.deleteButton}`}
                                            title="Delete Booking"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
