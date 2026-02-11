"use client";

import { Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface ExportButtonsProps {
    bookings: any[];
    metrics: any;
    monthName: string;
}

export default function ExportButtons({ bookings, metrics, monthName }: ExportButtonsProps) {

    const downloadExcel = () => {
        const wb = XLSX.utils.book_new();

        // Summary Sheet
        const summaryData = [
            ["Monthly Report Summary"],
            ["Month:", monthName],
            ["Total Bookings:", metrics.totalBookings],
            ["Total Guests:", metrics.totalGuests],
            ["Booked Days:", metrics.bookedDays],
            ["Occupancy Rate:", `${metrics.occupancy}%`],
            [],
            ["Detailed Bookings"]
        ];

        const bookingHeaders = ["Guest Name", "Phone", "Check-in", "Check-out", "Guests", "Status"];
        const bookingData = bookings.map(b => [
            b.name || b.guest_name,
            b.phone,
            b.check_in,
            b.check_out,
            b.guests,
            b.status || 'Confirmed'
        ]);

        const wsSource = [...summaryData, bookingHeaders, ...bookingData];
        const ws = XLSX.utils.aoa_to_sheet(wsSource);
        XLSX.utils.book_append_sheet(wb, ws, "Monthly Report");

        XLSX.writeFile(wb, `CityView_Report_${monthName.replace(' ', '_')}.xlsx`);
    };

    const downloadPDF = () => {
        const doc = new jsPDF() as any;

        // Header
        doc.setFontSize(22);
        doc.setTextColor(255, 56, 92); // Airbnb Red
        doc.text("CityView Studio", 14, 20);

        doc.setFontSize(16);
        doc.setTextColor(34, 34, 34);
        doc.text(`Monthly Room Management Report - ${monthName}`, 14, 30);

        // Summary Metrics
        doc.setFontSize(12);
        doc.text(`Total Bookings: ${metrics.totalBookings}`, 14, 45);
        doc.text(`Total Guests: ${metrics.totalGuests}`, 14, 52);
        doc.text(`Occupancy Rate: ${metrics.occupancy}%`, 14, 59);
        doc.text(`Booked Days: ${metrics.bookedDays} / ${metrics.totalDaysInMonth}`, 14, 66);

        // Table
        doc.autoTable({
            startY: 75,
            head: [['Guest Name', 'Phone', 'Check-in', 'Check-out', 'Guests']],
            body: bookings.map(b => [
                b.name || b.guest_name,
                b.phone,
                b.check_in,
                b.check_out,
                b.guests
            ]),
            headStyles: { fillStyle: 'fill', fillColor: [34, 34, 34] },
            alternateRowStyles: { fillColor: [248, 248, 248] },
        });

        doc.save(`CityView_Report_${monthName.replace(' ', '_')}.pdf`);
    };

    return (
        <div className="flex items-center gap-3">
            <button
                onClick={downloadExcel}
                className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 font-semibold rounded-xl border border-green-100 hover:bg-green-100 transition-all"
            >
                <Download className="w-4 h-4" />
                Excel
            </button>
            <button
                onClick={downloadPDF}
                className="flex items-center gap-2 px-4 py-2 bg-airbnb-red text-white font-semibold rounded-xl hover:bg-red-600 transition-all shadow-md shadow-red-100"
            >
                <Download className="w-4 h-4" />
                PDF
            </button>
        </div>
    );
}
