"use client";

import ListingMedia from '@/components/ListingMedia';
import VideoTour from '@/components/VideoTour';
import ListingDetails from '@/components/ListingDetails';
import BookingForm from '@/components/BookingForm';
import LocationSection from '@/components/LocationSection';
import Navbar from '@/components/Navbar';

const photos = [
  { src: '/media/photos/bedroom-1.jpg', alt: 'Master Bedroom', category: 'Bedroom' },
  { src: '/media/photos/Bedroom.avif', alt: 'Bedroom Cozy Corner', category: 'Bedroom' },
  { src: '/media/photos/bedroom-2.jpg', alt: 'Bedroom Side View', category: 'Bedroom' },
  { src: '/media/photos/kitchen-1.jpg', alt: 'Modern Kitchen', category: 'Kitchen' },
  { src: '/media/photos/kitchen-2.avif', alt: 'Kitchen Appliances', category: 'Kitchen' },
  { src: '/media/photos/Full Kitchen (2).avif', alt: 'Full Kitchen View', category: 'Kitchen' },
  { src: '/media/photos/bathroom-1.avif', alt: 'Luxury Bathroom', category: 'Bathroom' },
  { src: '/media/photos/livingroom-1.avif', alt: 'Living Area', category: 'Additional photos' },
  { src: '/media/photos/Living room (2).avif', alt: 'Spacious Living Area', category: 'Additional photos' },
  { src: '/media/photos/additionalphotos.jpeg', alt: 'Additional Room Detail', category: 'Additional photos' },
  { src: '/media/photos/additionalphotos (2).jpeg', alt: 'Additional Space', category: 'Additional photos' },
  { src: '/media/photos/Aadditionalphotos.jpeg', alt: 'Property Exterior', category: 'Additional photos' }
];

const videoSrc = '/media/photos/studio-video.mp4';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-[1120px] mx-auto px-6 pt-6 pb-16">
        {/* Sections order on mobile: 1. Photo, 2. Title, 3. Book Form, 4. Details, 5. Video, 6. Map */}

        {/* 1. Hero / Photos Section (ListingMedia handles its own responsiveness) */}
        <div className="order-1 md:order-none">
          <ListingMedia photos={photos} />
        </div>

        {/* 2. Title + Location Section */}
        <div className="mt-6 mb-8 order-2 md:order-none">
          <h1 className="text-2xl md:text-[26px] font-bold text-[#222222] leading-tight mb-2">
            CityView Studio · 6th Floor panoramic escape
          </h1>
          <div className="flex items-center gap-1 text-[#717171] text-base">
            <span className="underline cursor-pointer font-medium hover:text-black transition-colors">Panchkula, near IT Park</span>
            <span>·</span>
            <span className="underline cursor-pointer font-medium hover:text-black transition-colors">Haryana, India</span>
          </div>
        </div>

        {/* Dynamic Grid Layout for Desktop vs Stack for Mobile */}
        <div className="flex flex-col md:grid md:grid-cols-[1fr_366px] md:gap-20">

          {/* Main Content Area */}
          <section className="space-y-12 order-4 md:order-1">
            {/* 4. About this place & What this place offers */}
            <ListingDetails />

            {/* 6. Video tour */}
            <div className="order-6 md:order-none">
              <VideoTour src={videoSrc} />
            </div>

            {/* 7. Location map */}
            <div className="order-7 md:order-none">
              <LocationSection />
            </div>
          </section>

          {/* Sidebar / Booking Form */}
          <aside className="order-3 md:order-2 mb-12 md:mb-0">
            <div className="md:sticky md:top-[120px]">
              <BookingForm />
            </div>
          </aside>
        </div>
      </div>

      {/* Optional: Sticky Mobile Reserve Button (as recommended by prompt) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#ebebeb] px-6 py-4 flex items-center justify-between z-50">
        <div>
          <span className="font-bold text-lg">₹4,999</span>
          <span className="text-sm text-[#717171] ml-1">night</span>
        </div>
        <button
          onClick={() => window.scrollTo({ top: document.querySelector('aside')?.offsetTop || 0, behavior: 'smooth' })}
          className="bg-[#ff385c] text-white px-8 py-3 rounded-lg font-bold shadow-lg active:scale-95 transition-all"
        >
          Reserve
        </button>
      </div>
    </main>
  );
}
