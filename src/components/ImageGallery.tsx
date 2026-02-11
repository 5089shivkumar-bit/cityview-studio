"use client";

import { useState } from 'react';
import Image from 'next/image';
import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import styles from './ImageGallery.module.css';

export interface GalleryMedia {
    src: string;
    alt: string;
    label: string;
    type?: 'image' | 'video';
}

interface ImageGalleryProps {
    media: GalleryMedia[];
}

export default function ImageGallery({ media }: ImageGalleryProps) {
    const [index, setIndex] = useState(-1);

    if (!media || media.length === 0) return null;

    // Prepare slides for Lightbox
    const slides = media.map((item) => {
        if (item.type === 'video') {
            return {
                type: "video" as const,
                width: 1280,
                height: 720,
                poster: "/media/photos/kitchen-1.jpg", // Fallback poster
                sources: [
                    {
                        src: item.src,
                        type: "video/mp4",
                    },
                ],
                title: item.label,
                description: item.alt,
            };
        }
        return {
            src: item.src,
            alt: item.alt,
            title: item.label,
            description: item.alt,
        };
    });

    // Main grid display (max 5)
    const displayMedia = media.slice(0, 5);

    return (
        <div className={styles.container}>
            <div className={styles.airbnbGrid}>
                {displayMedia.map((item, i) => (
                    <div
                        key={i}
                        className={`${styles.gridItem} ${i === 0 ? styles.mainImage : styles.subImage}`}
                        onClick={() => setIndex(i)}
                    >
                        {item.type === 'video' ? (
                            <div className={styles.videoThumbnail}>
                                <video src={item.src} className={styles.image} muted playsInline />
                                <div className={styles.playIconBox}>
                                    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', fill: 'white', height: '24px', width: '24px' }}><path d="m24.3333333 16-16 10v-20z"></path></svg>
                                </div>
                            </div>
                        ) : (
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                className={styles.image}
                                sizes={i === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                                priority={i === 0}
                                loading={i === 0 ? "eager" : "lazy"}
                            />
                        )}
                        <div className={styles.hoverOverlay} />
                    </div>
                ))}

                {media.length > 5 && (
                    <button className={styles.showAllButton} onClick={() => setIndex(0)}>
                        Show all {media.length} photos
                    </button>
                )}
            </div>

            <Lightbox
                index={index}
                slides={slides}
                open={index >= 0}
                close={() => setIndex(-1)}
                plugins={[Video, Captions, Thumbnails]}
                captions={{ showToggle: true, descriptionTextAlign: 'center' }}
                video={{
                    autoPlay: true,
                    controls: true,
                    playsInline: true,
                }}
            />
        </div>
    );
}
