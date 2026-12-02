import HeroCollage from "@/components/sections/HeroCollage";
import FounderStory from "@/components/sections/FounderStory";
import Philosophy from "@/components/sections/Philosophy";
import StoriesInMotion from "@/components/sections/StoriesInMotion";
import ServiceDiscovery from "@/components/sections/ServiceDiscovery";
import FeaturedGallery from "@/components/sections/FeaturedGallery";
import CinematicFilms from "@/components/sections/CinematicFilms";
import FullscreenWeddingFilm from "@/components/sections/FullscreenWeddingFilm";
import OfferingsAccordion from "@/components/sections/OfferingsAccordion";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import LeadEnquiry from "@/components/sections/LeadEnquiry";

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#FAF9F6]">
      {/* SECTION 02: Floating Collage Hero */}
      <HeroCollage />

      {/* FOUNDER STORY: Handwritten Note */}
      <FounderStory />

      {/* SECTION 03: Editorial Brand Philosophy */}
      <Philosophy />

      {/* STORIES IN MOTION: Autoplay Wedding Reels */}
      <StoriesInMotion />

      {/* SECTION 04: Explore Our Services */}
      <ServiceDiscovery />

      {/* SECTION 05: The Good Stuff (Featured Gallery) */}
      <FeaturedGallery />

      {/* SECTION 06: Fullscreen Wedding Film (Edge-to-Edge Cinematic Break) */}
      <FullscreenWeddingFilm />

      {/* SECTION 07: OUR FILMS — PRESS PLAY ON love (Cinematic Films) */}
      <CinematicFilms />

      {/* SECTION 08: Your Day, Your Way (Offerings Accordion) */}
      <OfferingsAccordion />

      {/* SECTION 09: Four Steps to Forever (Process Timeline) */}
      <ProcessTimeline />

      {/* SECTION 10: Lead Enquiry (Your Story, Next?) */}
      <LeadEnquiry />
    </div>
  );
}
