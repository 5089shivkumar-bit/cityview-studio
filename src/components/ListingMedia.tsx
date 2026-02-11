"use client";

import { useState } from 'react';
import Image from 'next/image';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import styles from './ListingMedia.module.css';

interface Photo {
    src: string;
    alt: string;
    category: string;
}

interface ListingMediaProps {
    photos: Photo[];
}

export default function ListingMedia({ photos }: ListingMediaProps) {
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(-1);

    const categories = Array.from(new Set(photos.map(p => p.category)));

    // Find a hero image (first Bedroom photo or just the first photo)
    const heroPhoto = photos.find(p => p.category === 'Bedroom') || photos[0];

    // Prepare slides for Lightbox
    const slides = photos.map(p => ({ src: p.src, alt: p.alt }));

    const openLightbox = (photoSrc: string) => {
        const index = photos.findIndex(p => p.src === photoSrc);
        setLightboxIndex(index);
    };

    if (!heroPhoto) return null;

    return (
        <div className={styles.container}>
            {/* Mobile Hero (One photo, full width) */}
            <div className="md:hidden relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4" onClick={() => setIsGalleryOpen(true)}>
                <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    className="object-cover"
                    priority
                />
                <button
                    className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm border border-gray-200 px-4 py-2 rounded-lg text-sm font-bold shadow-sm flex items-center gap-2"
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsGalleryOpen(true);
                    }}
                >
                    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-current"><path d="M5 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm7 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-7 9c2.76 0 5 2.24 5 5H0c0-2.76 2.24-5 5-5zm7 0c2.76 0 5 2.24 5 5h-10c0-2.76 2.24-5 5-5z"></path></svg>
                    Show all photos
                </button>
            </div>

            {/* Desktop Hero Section */}
            <div className={`hidden md:block ${styles.heroWrapper}`} onClick={() => setIsGalleryOpen(true)}>
                <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    className={styles.heroImage}
                    priority
                    sizes="(max-width: 1200px) 100vw, 1200px"
                />
                <button
                    className={styles.showAllButton}
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsGalleryOpen(true);
                    }}
                >
                    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-current"><path d="M5 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm7 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-7 9c2.76 0 5 2.24 5 5H0c0-2.76 2.24-5 5-5zm7 0c2.76 0 5 2.24 5 5h-10c0-2.76 2.24-5 5-5z"></path></svg>
                    Show all photos
                </button>
            </div>

            {/* Categorized Gallery Modal */}
            {isGalleryOpen && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modalHeader}>
                        <button className={styles.closeBtn} onClick={() => setIsGalleryOpen(false)}>
                            <svg viewBox="0 0 32 32" style={{ display: 'block', fill: 'none', height: '16px', width: '16px', stroke: 'currentcolor', strokeWidth: '3', overflow: 'visible' }} aria-hidden="true" role="presentation" focusable="false"><path d="m6 6 20 20M26 6 6 26"></path></svg>
                        </button>
                    </div>
                    <div className={styles.modalBody}>
                        {categories.map((category) => (
                            <div key={category} className={styles.categorySection}>
                                <h2 className={styles.categoryTitle}>{category}</h2>
                                <div className={styles.photoGrid}>
                                    {photos
                                        .filter(p => p.category === category)
                                        .map((photo, idx) => (
                                            <div
                                                key={idx}
                                                className={styles.photoItem}
                                                onClick={() => openLightbox(photo.src)}
                                            >
                                                <Image
                                                    src={photo.src}
                                                    alt={photo.alt}
                                                    fill
                                                    className={styles.galleryImage}
                                                    sizes="(max-width: 640px) 100vw, 380px"
                                                />
                                                <div className={styles.hoverOverlay} />
                                            </div>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Lightbox for Individual Photo Viewing */}
            <Lightbox
                index={lightboxIndex}
                slides={slides}
                open={lightboxIndex >= 0}
                close={() => setLightboxIndex(-1)}
            />
        </div>
    );
}
