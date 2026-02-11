"use client";

import styles from './LocationSection.module.css';

interface LocationSectionProps {
    addressLink?: string;
}

export default function LocationSection({ addressLink = "https://share.google/wyg8EMHABz9z4ioaS" }: LocationSectionProps) {
    // Standard Embed URL for some visual context (IT Park Panchkula area)
    const embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13716.481234567!2d76.848!3d30.712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f934211111111%3A0x1111111111111111!2sIT%20Park%20Panchkula!5e0!3m2!1sen!2sin!4v1707496000000!5m2!1sen!2sin";

    return (
        <section className="py-12 border-t border-gray-200">
            <h2 className="text-xl md:text-2xl font-bold text-[#222222] mb-6">Where you’ll be</h2>

            <div className="space-y-6">
                <div className="w-full aspect-video md:aspect-[21/9] rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative group">
                    <iframe
                        title="Property Location Map"
                        src={embedUrl}
                        className="w-full h-full border-0"
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                    <div className="absolute inset-0 bg-black/5 pointer-events-none group-hover:bg-transparent transition-colors" />
                </div>

                <div className="max-w-2xl">
                    <p className="text-base md:text-[17px] text-[#222222] leading-[1.6] mb-6">
                        Here is the location of the building. Once you arrive, take the lift to the 6th floor. The studio is ready for you.
                    </p>

                    <a
                        href={addressLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 border-2 border-black rounded-xl font-bold text-black hover:bg-black hover:text-white transition-all active:scale-95 text-base md:text-lg"
                    >
                        <svg viewBox="0 0 32 32" className="w-5 h-5 fill-current"><path d="M16 0C10.477 0 6 4.477 6 10c0 10 10 22 10 22s10-12 10-22c0-5.523-4.477-10-10-10zm0 15c-2.761 0-5-2.239-5-5s2.239-5 5-5 5 2.239 5 5-2.239 5-5 5z"></path></svg>
                        Open in Google Maps
                    </a>
                </div>
            </div>
        </section>
    );
}
