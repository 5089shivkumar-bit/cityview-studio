"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format, differenceInDays, addDays, isFriday, isSaturday, eachDayOfInterval } from 'date-fns';

import styles from './BookingForm.module.css';

const bookingSchema = z.object({
    checkIn: z.string().min(1, "Check-in date is required"),
    checkOut: z.string().min(1, "Check-out date is required"),
    guests: z.number().min(1).max(4),
    name: z.string().min(2, "Name is required"),
    phone: z.string().min(10, "Valid phone number is required"),
    email: z.string().email().optional().or(z.literal('')),
    message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function BookingForm() {
    const [step, setStep] = useState(1);
    const [totalPrice, setTotalPrice] = useState(0);
    const [nights, setNights] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [confirmation, setConfirmation] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const WEEKDAY_RATE = 1500;
    const WEEKEND_RATE = 2000;

    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<BookingFormData>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            guests: 1,
        }
    });

    const checkIn = watch('checkIn');
    const checkOut = watch('checkOut');

    useEffect(() => {
        if (checkIn && checkOut) {
            const start = new Date(checkIn);
            const end = new Date(checkOut);

            try {
                const days = eachDayOfInterval({ start, end });
                // We exclude the checkout day for the nights count
                const nightsArray = days.slice(0, -1);

                let total = 0;
                nightsArray.forEach(day => {
                    if (isFriday(day) || isSaturday(day)) {
                        total += WEEKEND_RATE;
                    } else {
                        total += WEEKDAY_RATE;
                    }
                });

                setNights(nightsArray.length);
                setTotalPrice(total);
            } catch (e) {
                setNights(0);
                setTotalPrice(0);
            }
        }
    }, [checkIn, checkOut]);

    const onSubmit = async (data: BookingFormData) => {
        if (isSubmitting || confirmation) return; // Prevent double submit

        setIsSubmitting(true);
        setError(null);
        try {
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...data,
                    totalPrice
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Booking failed');
            }
            const result = await response.json();
            setConfirmation(result);
            reset(); // Success: Clear Form
            setStep(2);
        } catch (err: any) {
            setError(err.message || "Failed to submit booking. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (confirmation) {
        return (
            <div className={styles.confirmation}>
                <div className={styles.successIcon}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                </div>
                <h3 className={styles.confirmationTitle}>Booking Confirmed!</h3>
                <p className={styles.confirmationMessage}>
                    Thank you, <strong>{confirmation.name}</strong>. We've received your request and will contact you shortly to finalize your stay.
                </p>

                <div className={styles.bookingSummary}>
                    <div className={styles.summaryRow}>
                        <span>Check-In</span>
                        <strong>{format(new Date(confirmation.checkIn), 'MMM d, yyyy')}</strong>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Check-Out</span>
                        <strong>{format(new Date(confirmation.checkOut), 'MMM d, yyyy')}</strong>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Guests</span>
                        <strong>{confirmation.guests} Guest{confirmation.guests > 1 ? 's' : ''}</strong>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Total Paid</span>
                        <strong>₹{confirmation.totalPrice}</strong>
                    </div>
                </div>

                <button
                    onClick={() => { setConfirmation(null); setStep(1); setError(null); }}
                    className={styles.submitButton}
                >
                    Book Another Stay
                </button>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Book Your Stay</h3>

            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                {error && (
                    <div className={styles.errorBox}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ef4444', flexShrink: 0 }}>
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        <span className={styles.errorText}>{error}</span>
                    </div>
                )}
                <div className={styles.grid}>
                    <div>
                        <label className={styles.label}>Check-In</label>
                        <input
                            type="date"
                            {...register('checkIn')}
                            min={format(new Date(), 'yyyy-MM-dd')}
                            className={styles.input}
                        />
                        {errors.checkIn && <p className={styles.error}>{errors.checkIn.message}</p>}
                    </div>
                    <div>
                        <label className={styles.label}>Check-Out</label>
                        <input
                            type="date"
                            {...register('checkOut')}
                            min={checkIn ? format(addDays(new Date(checkIn), 1), 'yyyy-MM-dd') : format(addDays(new Date(), 1), 'yyyy-MM-dd')}
                            className={styles.input}
                        />
                        {errors.checkOut && <p className={styles.error}>{errors.checkOut.message}</p>}
                    </div>
                </div>

                <div>
                    <label className={styles.label}>Guests</label>
                    <select
                        {...register('guests', { valueAsNumber: true })}
                        className={styles.select}
                    >
                        {[1, 2, 3, 4].map(num => (
                            <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className={styles.label}>Full Name</label>
                    <input
                        type="text"
                        {...register('name')}
                        placeholder="John Doe"
                        className={styles.input}
                    />
                    {errors.name && <p className={styles.error}>{errors.name.message}</p>}
                </div>

                <div>
                    <label className={styles.label}>Phone Number</label>
                    <input
                        type="tel"
                        {...register('phone')}
                        placeholder="+1 234 567 8900"
                        className={styles.input}
                    />
                    {errors.phone && <p className={styles.error}>{errors.phone.message}</p>}
                </div>

                <div>
                    <label className={styles.label}>Email <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input
                        type="email"
                        {...register('email')}
                        placeholder="john@example.com"
                        className={styles.input}
                    />
                </div>

                <div>
                    <label className={styles.label}>Message <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <textarea
                        rows={3}
                        {...register('message')}
                        placeholder="Any special requests?"
                        className={styles.textarea}
                    />
                </div>

                {nights > 0 && (
                    <div className={styles.summary}>
                        <div>
                            <p style={{ fontSize: '0.875rem', color: '#4b5563' }}>{nights} night{nights > 1 ? 's' : ''} stay</p>
                            <p style={{ fontSize: '1.125rem', fontWeight: 700, color: '#111827' }}>Total: ₹{totalPrice}</p>
                            <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '4px' }}>
                                (₹{WEEKDAY_RATE} week / ₹{WEEKEND_RATE} weekend)
                            </p>
                        </div>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting || nights <= 0 || !!confirmation}
                    className={styles.submitButton}
                >
                    {isSubmitting ? 'Processing...' : confirmation ? 'Booking confirmed ✅' : 'Confirm Booking'}
                </button>
            </form>
        </div>
    );
}
