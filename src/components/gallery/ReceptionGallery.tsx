"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GalleryPhoto } from "@/data/galleries";
import GalleryLightbox from "@/components/ui/GalleryLightbox";

interface ReceptionGalleryProps {
  photos: GalleryPhoto[];
}

function splitIntoColumns(photos: GalleryPhoto[], columnCount: number): GalleryPhoto[][] {
  const columns: GalleryPhoto[][] = Array.from({ length: columnCount }, () => []);
  photos.forEach((photo, idx) => {
    columns[idx % columnCount].push(photo);
  });
  return columns;
}

/**
 * Responsive masonry gallery for the Reception service page with full-screen lightbox viewing.
 */
export default function ReceptionGallery({ photos }: ReceptionGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const indexById = new Map(photos.map((photo, idx) => [photo.id, idx]));
  const desktopColumns = splitIntoColumns(photos, 3);
  const tabletColumns = splitIntoColumns(photos, 2);

  const renderPhotoCard = (photo: GalleryPhoto, sizes: string, priority = false) => {
    const globalIdx = indexById.get(photo.id) ?? 0;
    const aspectRatio =
      photo.width && photo.height ? `${photo.width} / ${photo.height}` : "2 / 3";

    return (
      <button
        key={photo.id}
        type="button"
        onClick={() => setLightboxIndex(globalIdx)}
        style={{ aspectRatio }}
        className="group relative w-full bg-[#ECE8E1] overflow-hidden cursor-pointer text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#171717]"
        aria-label={`View full size: ${photo.alt}`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </button>
    );
  };

  return (
    <section id="reception-gallery" className="py-16 md:py-24 bg-[#FAF9F6]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Gallery Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#777777] uppercase block mb-1">
              CURATED PHOTOGRAPHS • {String(photos.length).padStart(2, "0")} FRAMES
            </span>
            <h2 className="font-display text-[36px] md:text-[48px] uppercase tracking-tight text-[#171717] leading-none">
              RECEPTION{" "}
              <span className="font-editorial lowercase italic font-normal text-[40px] md:text-[54px]">
                gallery.
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#171717] hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
          >
            <span>ENQUIRE FOR YOUR RECEPTION</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Desktop 3-Column Masonry */}
        <div className="hidden lg:grid grid-cols-3 gap-3 xl:gap-4 items-start">
          {desktopColumns.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3 xl:gap-4">
              {column.map((photo) => renderPhotoCard(photo, "33vw"))}
            </div>
          ))}
        </div>

        {/* Tablet 2-Column Masonry */}
        <div className="hidden sm:grid lg:hidden grid-cols-2 gap-3 items-start">
          {tabletColumns.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3">
              {column.map((photo) => renderPhotoCard(photo, "50vw"))}
            </div>
          ))}
        </div>

        {/* Mobile 1-Column Feed */}
        <div className="grid sm:hidden grid-cols-1 gap-3">
          {photos.map((photo, idx) => renderPhotoCard(photo, "100vw", idx < 2))}
        </div>
      </div>

      {/* Fullscreen Photo Lightbox */}
      <GalleryLightbox
        photos={photos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
        title="Reception"
      />
    </section>
  );
}
