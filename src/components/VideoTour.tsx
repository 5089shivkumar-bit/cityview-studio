"use client";

import styles from './VideoTour.module.css';

interface VideoTourProps {
    src: string;
}

export default function VideoTour({ src }: VideoTourProps) {
    return (
        <section className="py-12 border-t border-gray-200">
            <h3 className="text-xl md:text-2xl font-bold text-[#222222] mb-6 text-left">Video tour</h3>
            <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-airbnb-soft border border-gray-100 bg-black group">
                {/* Standard Video Player */}
                <video
                    src={src}
                    className="w-full h-full object-contain"
                    controls
                    muted={false}
                    playsInline
                />

                {/* Visual Polish: Dark overlay that fades out when playing could be done with JS, but standard player is requested */}
            </div>
            <p className="mt-4 text-sm text-airbnb-gray font-medium">
                Take a quick walkthrough of the CityView Studio to see the panoramic views and modern layout.
            </p>
        </section>
    );
}
