import BookingForm from "@/components/BookingForm";
import styles from "../page.module.css";
import Image from "next/image";
import Link from "next/link";

export default function BookingPage() {
    return (
        <main className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl text-gray-800 hover:text-blue-600 transition">
                        &larr; Back to Home
                    </Link>
                    <span className="font-semibold text-gray-600">CityView Studio</span>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-center mb-8">Secure Your Stay</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Room Summary */}
                    <div className="space-y-6">
                        <div className="relative h-64 rounded-xl overflow-hidden shadow-md">
                            <Image
                                src="/media/bedroom-1.jpg"
                                alt="Room Preview"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                <h2 className="text-white text-2xl font-bold">Luxury Studio Apartment</h2>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-semibold mb-4">Amenities Included</h3>
                            <ul className="grid grid-cols-2 gap-3 text-gray-600 text-sm">
                                <li className="flex items-center gap-2"><span>✨</span> High-Speed WiFi</li>
                                <li className="flex items-center gap-2"><span>❄️</span> Air Conditioning</li>
                                <li className="flex items-center gap-2"><span>📺</span> Smart TV</li>
                                <li className="flex items-center gap-2"><span>🍳</span> Full Kitchen</li>
                                <li className="flex items-center gap-2"><span>🚿</span> Hot Water</li>
                                <li className="flex items-center gap-2"><span>📍</span> City View</li>
                            </ul>
                        </div>

                        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                            <h3 className="text-blue-900 font-semibold mb-2">Check-in Instructions</h3>
                            <p className="text-blue-800 text-sm">
                                Check-in time is from 2:00 PM. Access details will be sent to your phone/email upon confirmation.
                                Self check-in is available with a smart lock.
                            </p>
                        </div>
                    </div>

                    {/* Booking Form Side */}
                    <div>
                        <BookingForm />
                    </div>
                </div>
            </div>
        </main>
    );
}
