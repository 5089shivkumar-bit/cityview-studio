"use client";

import { useState } from 'react';
import styles from './ListingDetails.module.css';

// SVG Icons for amenities
const Icons = {
    Wifi: () => <svg viewBox="0 0 32 32" className={styles.amenityIcon}><path d="M16 26.25a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5zm0-10.25a10 10 0 0 1 10 10h-20a10 10 0 0 1 10-10zm0-7a17 17 0 0 1 16.21 12h-2.12a14.89 14.89 0 0 0-28.18 0H3.79A17 17 0 0 1 16 9zm0-7a24 24 0 0 1 23.36 19h-2.07a22 22 0 0 0-42.58 0H1.64A24 24 0 0 1 16 2z" /></svg>,
    Kitchen: () => <svg viewBox="0 0 32 32" className={styles.amenityIcon}><path d="M12 4a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8zm16 0a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8zM10 6H4v20h6V6zm16 0h-6v20h6V6z" /></svg>,
    Tv: () => <svg viewBox="0 0 32 32" className={styles.amenityIcon}><path d="M28 6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h24zm0 2H4v14h24V8zM11 26h10v2H11v-2z" /></svg>,
    Aircon: () => <svg viewBox="0 0 32 32" className={styles.amenityIcon}><path d="M28 4a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h24zm0 2H4v16h24V6zm-8 18h2v2h-2v-2zm-4 0h2v2h-2v-2zm-4 0h2v2h-2v-2z" /></svg>,
    Parking: () => <svg viewBox="0 0 32 32" className={styles.amenityIcon}><path d="M16 2a14 14 0 1 1 0 28 14 14 0 0 1 0-28zm0 2a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm1 5v7h4v2h-4v4h-2V9h2zm4 0a4 4 0 0 1 0 8h-4V9h4zm-2 2h-2v4h2a2 2 0 1 0 0-4z" /></svg>,
    Alarm: () => <svg viewBox="0 0 32 32" className={styles.amenityIcon}><path d="M16 3a13 13 0 1 1 0 26 13 13 0 0 1 0-26zm0 2a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm0 4a1 1 0 0 1 1 1v6h4a1 1 0 0 1 0 2h-5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z" /></svg>,
    Hairdryer: () => <svg viewBox="0 0 32 32" className={styles.amenityIcon}><path d="M24 4 a4 4 0 0 1 4 4 v8 a4 4 0 0 1-4 4 h-12 v4 h-2 v-12 h14 a2 2 0 0 0 2-2 v-4 a2 2 0 0 0-2-2 h-8 a4 4 0 0 0-4 4 v4 h-2 v-4 a6 6 0 0 1 6-6 h8 z" /></svg>,
    Iron: () => <svg viewBox="0 0 32 32" className={styles.amenityIcon}><path d="M4 22h24v2H4v-2zm2-14a6 6 0 0 1 6-6h12v2H12a4 4 0 0 0-4 4v8h20v2H4v-10h2V8z" /></svg>,
};

const amenities = [
    { category: 'Bathroom', items: ['Hair dryer', 'Cleaning products', 'Hot water', 'Shampoo'] },
    { category: 'Bedroom & Laundry', items: ['Essentials (Towels, bed sheets, etc.)', 'Hangers', 'Iron', 'Room-darkening shades'] },
    { category: 'Entertainment', items: ['TV with standard cable', 'Books and reading material'] },
    { category: 'Heating & Cooling', items: ['Air conditioning', 'Heating'] },
    { category: 'Safety', items: ['Smoke alarm', 'Carbon monoxide alarm', 'Fire extinguisher', 'First aid kit'] },
    { category: 'Kitchen & Dining', items: ['Fully equipped kitchen', 'Refrigerator', 'Microwave', 'Cooking basics', 'Dishes and silverware'] },
    { category: 'Parking & Facilities', items: ['Free parking on premises', 'Shared gym in building'] },
    { category: 'Services', items: ['Long term stays allowed', 'Self check-in'] },
];

const previewAmenities = [
    { name: 'Kitchen', icon: <Icons.Kitchen /> },
    { name: 'Wifi', icon: <Icons.Wifi /> },
    { name: 'Dedicated workspace', icon: <Icons.Tv /> },
    { name: 'Free parking on premises', icon: <Icons.Parking /> },
    { name: 'Air conditioning', icon: <Icons.Aircon /> },
    { name: 'TV', icon: <Icons.Tv /> },
    { name: 'Smoke alarm', icon: <Icons.Alarm /> },
    { name: 'Hair dryer', icon: <Icons.Hairdryer /> },
];

export default function ListingDetails() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

    return (
        <div className={styles.detailsContainer}>
            {/* Host Section */}
            <div className={styles.hostSection}>
                <div>
                    <h2 className={styles.hostTitle}>Hosted by CityView Studio</h2>
                    <div className={styles.listingStats}>
                        2 guests · 1 bedroom · 1 bed · 1 bathroom
                    </div>
                </div>
                <div className={styles.hostAvatar}>CS</div>
            </div>

            {/* About this place */}
            <section className="mb-12">
                <h3 className="text-xl md:text-2xl font-bold text-[#222222] mb-4">About this place</h3>
                <div className={`relative ${!isDescriptionExpanded ? 'max-h-24 overflow-hidden md:max-h-none' : ''}`}>
                    <p className="text-base md:text-[17px] leading-[1.6] text-[#222222]">
                        Welcome to our modern studio apartment located on the 6th floor, offering
                        breathtaking panoramic views of the city. This space has been meticulously
                        designed to provide a perfect blend of style, comfort, and functionality.
                        <br /><br />
                        Whether you are here for business or leisure, our studio provides a tranquil
                        escape from the bustling city. Enjoy the golden hour from our large windows
                        or cook a gourmet meal in the fully equipped kitchen.
                    </p>
                    {!isDescriptionExpanded && (
                        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent md:hidden" />
                    )}
                </div>
                <button
                    onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                    className="mt-3 text-base font-bold text-[#222222] underline flex items-center gap-1 md:hidden"
                >
                    {isDescriptionExpanded ? 'Show less' : 'Read more'}
                    <svg viewBox="0 0 18 18" className={`w-4 h-4 transition-transform ${isDescriptionExpanded ? 'rotate-180' : ''}`}><path d="m16.29 4.3a1 1 0 1 1 1.41 1.42l-8 8a1 1 0 0 1 -1.41 0l-8-8a1 1 0 1 1 1.41-1.42l7.29 7.29z"></path></svg>
                </button>
            </section>

            {/* Amenities Preview */}
            <section>
                <h3 className={styles.sectionTitle}>What this place offers</h3>
                <div className={styles.amenitiesGrid}>
                    {previewAmenities.map((amenity, idx) => (
                        <div key={idx} className={styles.amenityItem}>
                            {amenity.icon}
                            <span>{amenity.name}</span>
                        </div>
                    ))}
                </div>
                <button
                    className={styles.showAllBtn}
                    onClick={() => setIsModalOpen(true)}
                >
                    Show all amenities
                </button>
            </section>

            {/* Amenities Modal */}
            {isModalOpen && (
                <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <button className={styles.closeBtn} onClick={() => setIsModalOpen(false)}>
                                <svg viewBox="0 0 32 32" style={{ width: 16, height: 16 }}><path d="m6 6 20 20M26 6 6 26" stroke="currentColor" strokeWidth="3" fill="none" /></svg>
                            </button>
                        </div>
                        <div className={styles.modalBody}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem' }}>What this place offers</h2>
                            {amenities.map((group, idx) => (
                                <div key={idx} className={styles.categoryGroup}>
                                    <h4 className={styles.categoryTitle}>{group.category}</h4>
                                    <div className={styles.categoryList}>
                                        {group.items.map((item, i) => (
                                            <div key={i} className={styles.modalAmenity}>
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
