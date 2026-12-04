export type GalleryCategory =
  | "WEDDINGS"
  | "HALDI"
  | "PRE-WEDDINGS"
  | "MATERNITY"
  | "BABY"
  | "EVENTS";

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  aspect?: "portrait" | "landscape" | "square" | "tall" | "wide";
  width?: number;
  height?: number;
  caption?: string;
  subcollection?: string;
}

export interface GalleryTestimonial {
  quote: string;
  attribution: string;
  context?: string;
  portrait?: string;
  rating?: number;
}

export interface GalleryStory {
  id: string;
  slug: string;
  title: string;
  category: GalleryCategory;
  subtitle: string;
  coverImage: string;
  coverAspect?: "portrait" | "landscape" | "square";
  curatedImages: GalleryPhoto[];
  film?: {
    youtubeId: string;
    title: string;
    duration?: string;
  };
  testimonial?: GalleryTestimonial;
  visibility: "public" | "private";
  relatedSlugs?: string[];
  // Private full client gallery configuration
  clientGallery?: {
    totalPhotos: number;
    downloadEnabled: boolean;
    accessPin: string; // Server-side validated passcode (e.g. "AKHILA2026")
    subcollections: {
      name: string;
      photos: GalleryPhoto[];
    }[];
  };
}

// -----------------------------------------------------------------------------
export function isCoupleStory(story: { category: GalleryCategory; title: string }): boolean {
  return story.category === "WEDDINGS" || story.category === "PRE-WEDDINGS" || story.title.includes("+");
}

// VERIFIED CURATED GALLERIES
// Based exclusively on verified client projects, official films & Google Business reviews
// -----------------------------------------------------------------------------

export const galleryStories: GalleryStory[] = [
  // 1. Akhila & Vepunder — Wedding Story (Has matching film + verified review by Vepunder Reddy)
  {
    id: "gallery-akhila-vepunder",
    slug: "akhila-vepunder",
    title: "Akhila & Vepunder",
    category: "WEDDINGS",
    subtitle: "Wedding Story",
    coverImage: "/images/galleries/akhila-vepunder/cover.jpg",
    coverAspect: "portrait",
    film: {
      youtubeId: "_vcd55hbiso",
      title: "Akhila & Vepunder Wedding Video 4K",
      duration: "4:14",
    },
    testimonial: {
      quote:
        "We recently hired Picture Perfect Photography for our wedding, and we are extremely happy with the results. The photography was beautiful, capturing every special moment perfectly. Their dedication, professionalism, and attention to detail were exceptional.",
      attribution: "Vepunder Reddy",
      context: "Wedding Photography · Hyderabad",
      portrait: "/images/galleries/akhila-vepunder/cover.jpg",
      rating: 5,
    },
    visibility: "public",
    relatedSlugs: ["bhavana-manoj", "nithin-hasini", "spoorthy-sudeer"],
    curatedImages: [
      {
            id: "av-01",
                        src: "/images/galleries/akhila-vepunder/CAP04008.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 1",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-02",
                        src: "/images/galleries/akhila-vepunder/CAP04101.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 2",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-03",
                        src: "/images/galleries/akhila-vepunder/CAP04113.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 3",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-04",
                        src: "/images/galleries/akhila-vepunder/CAP04143.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 4",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-05",
                        src: "/images/galleries/akhila-vepunder/CAP04147.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 5",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-06",
                        src: "/images/galleries/akhila-vepunder/CAP04230.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 6",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-07",
                        src: "/images/galleries/akhila-vepunder/CAP04245.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 7",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-08",
                        src: "/images/galleries/akhila-vepunder/CAP04256.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 8",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-09",
                        src: "/images/galleries/akhila-vepunder/CAP04259.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 9",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-10",
                        src: "/images/galleries/akhila-vepunder/CAP04261.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 10",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-11",
                        src: "/images/galleries/akhila-vepunder/CAP04268.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 11",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-12",
                        src: "/images/galleries/akhila-vepunder/CAP04276.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 12",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-13",
                        src: "/images/galleries/akhila-vepunder/CAP04281.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 13",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-14",
                        src: "/images/galleries/akhila-vepunder/SRU08767.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 14",
            width: 1700,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-15",
                        src: "/images/galleries/akhila-vepunder/SRU08769-2.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 15",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-16",
                        src: "/images/galleries/akhila-vepunder/SRU08769.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 16",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-17",
                        src: "/images/galleries/akhila-vepunder/SRU08796.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 17",
            width: 2200,
            height: 1467,
            aspect: "landscape"
      },
      {
            id: "av-18",
                        src: "/images/galleries/akhila-vepunder/SRU08805.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 18",
            width: 1046,
            height: 1308,
            aspect: "portrait"
      },
      {
            id: "av-19",
                        src: "/images/galleries/akhila-vepunder/SRU08806.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 19",
            width: 2200,
            height: 1467,
            aspect: "landscape"
      },
      {
            id: "av-20",
                        src: "/images/galleries/akhila-vepunder/SRU08808.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 20",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-21",
                        src: "/images/galleries/akhila-vepunder/SRU08809.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 21",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-22",
                        src: "/images/galleries/akhila-vepunder/SRU08817.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 22",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-23",
                        src: "/images/galleries/akhila-vepunder/SRU08818.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 23",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-24",
                        src: "/images/galleries/akhila-vepunder/SRU08831.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 24",
            width: 2200,
            height: 1466,
            aspect: "landscape"
      },
      {
            id: "av-25",
                        src: "/images/galleries/akhila-vepunder/SRU08850.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 25",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-26",
                        src: "/images/galleries/akhila-vepunder/SRU08852.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 26",
            width: 2200,
            height: 1467,
            aspect: "landscape"
      },
      {
            id: "av-27",
                        src: "/images/galleries/akhila-vepunder/SRU08880.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 27",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-28",
                        src: "/images/galleries/akhila-vepunder/SRU08902.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 28",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-29",
                        src: "/images/galleries/akhila-vepunder/SRU08903.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 29",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-30",
                        src: "/images/galleries/akhila-vepunder/SRU08910.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 30",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-31",
                        src: "/images/galleries/akhila-vepunder/SRU08911.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 31",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-32",
                        src: "/images/galleries/akhila-vepunder/SRU08912.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 32",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-33",
                        src: "/images/galleries/akhila-vepunder/SRU08917.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 33",
            width: 2200,
            height: 1467,
            aspect: "landscape"
      },
      {
            id: "av-34",
                        src: "/images/galleries/akhila-vepunder/SRU08922.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 34",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-35",
                        src: "/images/galleries/akhila-vepunder/SRU08929.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 35",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-36",
                        src: "/images/galleries/akhila-vepunder/SRU09051.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 36",
            width: 1467,
            height: 2200,
            aspect: "tall"
      }
],
    clientGallery: {
      totalPhotos: 36,
      downloadEnabled: true,
      accessPin: "AKHILA2026",
      subcollections: [
        {
          name: "Wedding Ceremony & Muhurtham",
          photos: [
      {
            id: "av-01",
                        src: "/images/galleries/akhila-vepunder/CAP04008.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 1",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-02",
                        src: "/images/galleries/akhila-vepunder/CAP04101.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 2",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-03",
                        src: "/images/galleries/akhila-vepunder/CAP04113.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 3",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-04",
                        src: "/images/galleries/akhila-vepunder/CAP04143.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 4",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-05",
                        src: "/images/galleries/akhila-vepunder/CAP04147.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 5",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-06",
                        src: "/images/galleries/akhila-vepunder/CAP04230.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 6",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-07",
                        src: "/images/galleries/akhila-vepunder/CAP04245.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 7",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-08",
                        src: "/images/galleries/akhila-vepunder/CAP04256.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 8",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-09",
                        src: "/images/galleries/akhila-vepunder/CAP04259.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 9",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-10",
                        src: "/images/galleries/akhila-vepunder/CAP04261.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 10",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-11",
                        src: "/images/galleries/akhila-vepunder/CAP04268.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 11",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-12",
                        src: "/images/galleries/akhila-vepunder/CAP04276.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 12",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-13",
                        src: "/images/galleries/akhila-vepunder/CAP04281.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 13",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-14",
                        src: "/images/galleries/akhila-vepunder/SRU08767.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 14",
            width: 1700,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-15",
                        src: "/images/galleries/akhila-vepunder/SRU08769-2.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 15",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-16",
                        src: "/images/galleries/akhila-vepunder/SRU08769.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 16",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-17",
                        src: "/images/galleries/akhila-vepunder/SRU08796.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 17",
            width: 2200,
            height: 1467,
            aspect: "landscape"
      },
      {
            id: "av-18",
                        src: "/images/galleries/akhila-vepunder/SRU08805.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 18",
            width: 1046,
            height: 1308,
            aspect: "portrait"
      },
      {
            id: "av-19",
                        src: "/images/galleries/akhila-vepunder/SRU08806.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 19",
            width: 2200,
            height: 1467,
            aspect: "landscape"
      },
      {
            id: "av-20",
                        src: "/images/galleries/akhila-vepunder/SRU08808.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 20",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-21",
                        src: "/images/galleries/akhila-vepunder/SRU08809.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 21",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-22",
                        src: "/images/galleries/akhila-vepunder/SRU08817.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 22",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-23",
                        src: "/images/galleries/akhila-vepunder/SRU08818.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 23",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-24",
                        src: "/images/galleries/akhila-vepunder/SRU08831.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 24",
            width: 2200,
            height: 1466,
            aspect: "landscape"
      },
      {
            id: "av-25",
                        src: "/images/galleries/akhila-vepunder/SRU08850.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 25",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-26",
                        src: "/images/galleries/akhila-vepunder/SRU08852.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 26",
            width: 2200,
            height: 1467,
            aspect: "landscape"
      },
      {
            id: "av-27",
                        src: "/images/galleries/akhila-vepunder/SRU08880.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 27",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-28",
                        src: "/images/galleries/akhila-vepunder/SRU08902.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 28",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-29",
                        src: "/images/galleries/akhila-vepunder/SRU08903.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 29",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-30",
                        src: "/images/galleries/akhila-vepunder/SRU08910.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 30",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-31",
                        src: "/images/galleries/akhila-vepunder/SRU08911.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 31",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-32",
                        src: "/images/galleries/akhila-vepunder/SRU08912.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 32",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-33",
                        src: "/images/galleries/akhila-vepunder/SRU08917.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 33",
            width: 2200,
            height: 1467,
            aspect: "landscape"
      },
      {
            id: "av-34",
                        src: "/images/galleries/akhila-vepunder/SRU08922.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 34",
            width: 1760,
            height: 2200,
            aspect: "portrait"
      },
      {
            id: "av-35",
                        src: "/images/galleries/akhila-vepunder/SRU08929.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 35",
            width: 1467,
            height: 2200,
            aspect: "tall"
      },
      {
            id: "av-36",
                        src: "/images/galleries/akhila-vepunder/SRU09051.jpg",
            alt: "Akhila & Vepunder wedding ceremony photograph 36",
            width: 1467,
            height: 2200,
            aspect: "tall"
      }
],
        },
      ],
    },
  },
  // 2. Bhavana & Manoj — Wedding Story
  {
    id: "gallery-bhavana-manoj",
    slug: "bhavana-manoj",
    title: "Bhavana & Manoj",
    category: "WEDDINGS",
    subtitle: "Wedding Story",
    coverImage: "/images/galleries/bhavana-manoj/cover.jpg",
    coverAspect: "portrait",
    visibility: "public",
    relatedSlugs: ["akhila-vepunder", "spoorthy-sudeer", "pradeep-reddy"],
    curatedImages: [
      {
        id: "bm-01",
        src: "/images/galleries/bhavana-manoj/cover.jpg",
        alt: "Bhavana & Manoj seated together on the celebration sofa",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-02",
        src: "/images/galleries/bhavana-manoj/PP_04540.jpg",
        alt: "Bhavana & Manoj stage portrait in evening attire",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-03",
        src: "/images/galleries/bhavana-manoj/PP_04559.jpg",
        alt: "Bhavana & Manoj intimate couple portrait holding hands",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-04",
        src: "/images/galleries/bhavana-manoj/PP_04565.jpg",
        alt: "Bhavana & Manoj wide stage frame with floral arch backdrop",
        width: 3878,
        height: 5817,
        aspect: "tall",
      },
      {
        id: "bm-05",
        src: "/images/galleries/bhavana-manoj/PP_04583.jpg",
        alt: "Bhavana & Manoj standing beneath the floral arch",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-06",
        src: "/images/galleries/bhavana-manoj/PP_04587.jpg",
        alt: "Bhavana & Manoj candid embrace in front of cascading florals",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-07",
        src: "/images/galleries/bhavana-manoj/PP_04595.jpg",
        alt: "Bhavana & Manoj portrait framed by lavender and white blooms",
        width: 3915,
        height: 5872,
        aspect: "tall",
      },
      {
        id: "bm-08",
        src: "/images/galleries/bhavana-manoj/PP_04609.jpg",
        alt: "Bhavana & Manoj joyful portrait beside floral arch",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-09",
        src: "/images/galleries/bhavana-manoj/PP_04619.jpg",
        alt: "Bhavana & Manoj close-up evening couple portrait",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-10",
        src: "/images/galleries/bhavana-manoj/PP_04645.jpg",
        alt: "Bhavana & Manoj sharing a quiet smile together",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-11",
        src: "/images/galleries/bhavana-manoj/PP_04671.jpg",
        alt: "Bhavana & Manoj classic stage portrait",
        width: 3837,
        height: 5755,
        aspect: "tall",
      },
      {
        id: "bm-12",
        src: "/images/galleries/bhavana-manoj/PP_04686.jpg",
        alt: "Bhavana & Manoj candid motion celebration frame",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-13",
        src: "/images/galleries/bhavana-manoj/PP_04696.jpg",
        alt: "Bhavana seated on the sofa with Manoj beside her",
        width: 3777,
        height: 5666,
        aspect: "tall",
      },
      {
        id: "bm-14",
        src: "/images/galleries/bhavana-manoj/PP_04713.jpg",
        alt: "Bhavana editorial bridal portrait in shimmering saree",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-15",
        src: "/images/galleries/bhavana-manoj/PP_04718.jpg",
        alt: "Bhavana over-the-shoulder bridal portrait amidst florals",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "bm-16",
        src: "/images/galleries/bhavana-manoj/PP_05218.jpg",
        alt: "Bhavana & Manoj dancing and twirling together",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
    ],
  },

  // 3. Spoorthy's Haldi — Haldi Story
  {
    id: "gallery-spoorthy-haldi",
    slug: "spoorthy-haldi",
    title: "Spoorthy's Haldi",
    category: "HALDI",
    subtitle: "Haldi Story",
    coverImage: "/images/galleries/spoorthy-haldi/cover.jpg",
    coverAspect: "portrait",
    visibility: "public",
    relatedSlugs: ["akhila-vepunder", "bhavana-manoj"],
    curatedImages: [
      {
        id: "sh-01",
        src: "/images/galleries/spoorthy-haldi/PP_07422.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 1",
        width: 3825,
        height: 5738,
        aspect: "tall",
      },
      {
        id: "sh-02",
        src: "/images/galleries/spoorthy-haldi/PP_07424.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 2",
        width: 3825,
        height: 5738,
        aspect: "tall",
      },
      {
        id: "sh-03",
        src: "/images/galleries/spoorthy-haldi/PP_07437.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 3",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-04",
        src: "/images/galleries/spoorthy-haldi/PP_07456.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 4",
        width: 3514,
        height: 5557,
        aspect: "tall",
      },
      {
        id: "sh-05",
        src: "/images/galleries/spoorthy-haldi/PP_07534.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 5",
        width: 6000,
        height: 4000,
        aspect: "landscape",
      },
      {
        id: "sh-06",
        src: "/images/galleries/spoorthy-haldi/PP_07545.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 6",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-07",
        src: "/images/galleries/spoorthy-haldi/PP_07547.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 7",
        width: 8000,
        height: 12000,
        aspect: "tall",
      },
      {
        id: "sh-08",
        src: "/images/galleries/spoorthy-haldi/PP_07553.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 8",
        width: 3972,
        height: 5617,
        aspect: "tall",
      },
      {
        id: "sh-09",
        src: "/images/galleries/spoorthy-haldi/PP_07582.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 9",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-10",
        src: "/images/galleries/spoorthy-haldi/PP_07593.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 10",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-11",
        src: "/images/galleries/spoorthy-haldi/PP_07596.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 11",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-12",
        src: "/images/galleries/spoorthy-haldi/PP_07613.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 12",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-13",
        src: "/images/galleries/spoorthy-haldi/PP_07616.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 13",
        width: 3825,
        height: 5738,
        aspect: "tall",
      },
      {
        id: "sh-14",
        src: "/images/galleries/spoorthy-haldi/PP_07623.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 14",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-15",
        src: "/images/galleries/spoorthy-haldi/PP_07631.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 15",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-16",
        src: "/images/galleries/spoorthy-haldi/PP_07636.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 16",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-17",
        src: "/images/galleries/spoorthy-haldi/PP_07639.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 17",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-18",
        src: "/images/galleries/spoorthy-haldi/PP_07640.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 18",
        width: 3996,
        height: 5994,
        aspect: "tall",
      },
      {
        id: "sh-19",
        src: "/images/galleries/spoorthy-haldi/PP_07649.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 19",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-20",
        src: "/images/galleries/spoorthy-haldi/PP_07655.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 20",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-21",
        src: "/images/galleries/spoorthy-haldi/PP_07656.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 21",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-22",
        src: "/images/galleries/spoorthy-haldi/PP_07657.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 22",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-23",
        src: "/images/galleries/spoorthy-haldi/PP_07659.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 23",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-24",
        src: "/images/galleries/spoorthy-haldi/PP_07867.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 24",
        width: 5551,
        height: 3701,
        aspect: "landscape",
      },
      {
        id: "sh-25",
        src: "/images/galleries/spoorthy-haldi/PP_07869.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 25",
        width: 5551,
        height: 3701,
        aspect: "landscape",
      },
      {
        id: "sh-26",
        src: "/images/galleries/spoorthy-haldi/PP_07889.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 26",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-27",
        src: "/images/galleries/spoorthy-haldi/PP_07911.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 27",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-28",
        src: "/images/galleries/spoorthy-haldi/PP_07967.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 28",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-29",
        src: "/images/galleries/spoorthy-haldi/PP_08043.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 29",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-30",
        src: "/images/galleries/spoorthy-haldi/PP_08047.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 30",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-31",
        src: "/images/galleries/spoorthy-haldi/PP_08063.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 31",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-32",
        src: "/images/galleries/spoorthy-haldi/PP_08071.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 32",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-33",
        src: "/images/galleries/spoorthy-haldi/PP_08102.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 33",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-34",
        src: "/images/galleries/spoorthy-haldi/PP_08104.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 34",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-35",
        src: "/images/galleries/spoorthy-haldi/PP_08108.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 35",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-36",
        src: "/images/galleries/spoorthy-haldi/PP_08123.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 36",
        width: 4000,
        height: 6000,
        aspect: "tall",
      },
      {
        id: "sh-37",
        src: "/images/galleries/spoorthy-haldi/PP_08135.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 37",
        width: 3973,
        height: 5960,
        aspect: "tall",
      },
      {
        id: "sh-38",
        src: "/images/galleries/spoorthy-haldi/PP_08138.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 38",
        width: 3973,
        height: 5960,
        aspect: "tall",
      },
      {
        id: "sh-39",
        src: "/images/galleries/spoorthy-haldi/PP_08145.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 39",
        width: 3973,
        height: 5960,
        aspect: "tall",
      },
      {
        id: "sh-40",
        src: "/images/galleries/spoorthy-haldi/PP_08146.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 40",
        width: 3973,
        height: 5960,
        aspect: "tall",
      },
      {
        id: "sh-41",
        src: "/images/galleries/spoorthy-haldi/PP_08150.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 41",
        width: 3973,
        height: 5960,
        aspect: "tall",
      },
      {
        id: "sh-42",
        src: "/images/galleries/spoorthy-haldi/PP_08151.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 42",
        width: 3973,
        height: 5960,
        aspect: "tall",
      },
      {
        id: "sh-43",
        src: "/images/galleries/spoorthy-haldi/PP_08152.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 43",
        width: 3973,
        height: 5960,
        aspect: "tall",
      },
      {
        id: "sh-44",
        src: "/images/galleries/spoorthy-haldi/PP_08157.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 44",
        width: 5960,
        height: 3973,
        aspect: "landscape",
      },
      {
        id: "sh-45",
        src: "/images/galleries/spoorthy-haldi/PP_08163.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 45",
        width: 5960,
        height: 3973,
        aspect: "landscape",
      },
      {
        id: "sh-46",
        src: "/images/galleries/spoorthy-haldi/PP_08165.jpg",
        alt: "Spoorthy's Haldi ceremony photograph 46",
        width: 5960,
        height: 3973,
        aspect: "landscape",
      }
    ],
  },
];

// Helper functions for lookup
export function getGalleryBySlug(slug: string): GalleryStory | undefined {
  return galleryStories.find((g) => g.slug === slug);
}

export function getAllGallerySlugs(): string[] {
  return galleryStories.map((g) => g.slug);
}

export function getPublicGalleries(): GalleryStory[] {
  return galleryStories.filter((g) => g.visibility === "public");
}

export function getRelatedGalleries(currentSlug: string): GalleryStory[] {
  const current = getGalleryBySlug(currentSlug);
  if (!current) return [];

  if (current.relatedSlugs && current.relatedSlugs.length > 0) {
    const list = current.relatedSlugs
      .map((slug) => getGalleryBySlug(slug))
      .filter((g): g is GalleryStory => Boolean(g));
    if (list.length > 0) return list;
  }

  // Fallback: match by category or other public galleries
  return galleryStories
    .filter((g) => g.slug !== currentSlug && g.visibility === "public")
    .slice(0, 3);
}
