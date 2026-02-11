import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { z } from 'zod';

const bookingSchema = z.object({
    checkIn: z.string(),
    checkOut: z.string(),
    guests: z.number().min(1),
    name: z.string().min(2),
    phone: z.string().min(5),
    email: z.string().email().optional().or(z.literal('')),
    message: z.string().optional(),
    totalPrice: z.number().min(0),
});

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const data = bookingSchema.parse(body);

        // Check availability
        const { data: existingBookings, error: checkError } = await supabase
            .from('bookings')
            .select('id')
            .eq('status', 'CONFIRMED')
            .lt('check_in', data.checkOut)
            .gt('check_out', data.checkIn);

        if (checkError) throw new Error(checkError.message);

        if (existingBookings && existingBookings.length > 0) {
            return NextResponse.json(
                { error: "These dates are already booked. Please choose different dates." },
                { status: 400 }
            );
        }

        const { data: booking, error } = await supabase
            .from('bookings')
            .insert([
                {
                    check_in: data.checkIn,
                    check_out: data.checkOut,
                    guests: data.guests,
                    name: data.name,
                    phone: data.phone,
                    email: data.email || null,
                    message: data.message || null,
                    total_price: data.totalPrice,
                    status: 'PENDING',
                },
            ])
            .select()
            .single();

        if (error) {
            console.error('Supabase error:', error);
            throw new Error(error.message);
        }

        // --- TRIGGER NOTIFICATIONS (PRO FEATURE) ---
        try {
            const twilio = require('twilio');
            const accountSid = process.env.TWILIO_ACCOUNT_SID;
            const authToken = process.env.TWILIO_AUTH_TOKEN;
            const client = twilio(accountSid, authToken);

            await client.messages.create({
                body: `🏠 *New Booking Request!*\n\n*Name:* ${booking.name}\n*Dates:* ${booking.check_in} to ${booking.check_out}\n*Guests:* ${booking.guests}\n*Total:* ₹${booking.total_price}\n*Status:* PENDING\n\nManage here: https://supabase.com/dashboard/project/fzvevkxfuonjyuruoxxa/editor/bookings`,
                from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
                to: `whatsapp:${process.env.OWNER_PHONE_NUMBER}`
            });
            console.log('WhatsApp notification sent successfully');
        } catch (notifyError) {
            console.error('Notification Error (Twilio):', notifyError);
            // We don't throw here so the user still gets their confirmation
        }

        return NextResponse.json({
            ...booking,
            checkIn: booking.check_in,
            checkOut: booking.check_out,
            totalPrice: booking.total_price,
        }, { status: 201 });
    } catch (error) {
        console.error('Full Booking error:', error);
        let errorMessage = 'Failed to create booking';
        if (error instanceof Error) {
            errorMessage = error.message;
        }
        return NextResponse.json(
            { error: errorMessage },
            { status: 400 }
        );
    }
}
