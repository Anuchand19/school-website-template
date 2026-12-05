import React from 'react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import ImageGallery from '../components/ImageGallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { IMAGES, GALLERY_IMAGES } from '../data/images';
import { SCHOOL_INFO } from '../data/schoolData';

/* Instagram logo — just the white camera glyph, no coloured background behind it */
function InstagramBadge({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="absolute right-2.5 top-2.5 z-10 block h-7 w-7 transition-transform duration-200 hover:scale-110"
      style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.65))' }}
    >
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
        <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" stroke="white" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4.1" stroke="white" strokeWidth="1.8" />
        <circle cx="17.3" cy="6.7" r="1.25" fill="white" />
      </svg>
    </a>
  );
}

/* Placeholder video block — replace with your school's own video embed. */
function VideoPlaceholder({ label }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden border border-[#131E18]/10 bg-[#F5F2EA] rounded-2xl">
      <img
        src="/images/stage.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="caption-pill absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#131E18] text-white whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

export default function GalleryPage() {
  usePageMeta(
    "Campus & Community Gallery | XYZ School",
    "Explore the photographic archive of XYZ School—capturing our architecture, learning studios, sports, and celebrations."
  );

  return (
    <div className="bg-[#FAF8F5]">
      {/* Visual Page Introduction */}
      <PageIntro
        label="PHOTOGRAPHIC ARCHIVE"
        title="Life & Spaces at XYZ School"
        description="A visual journey across our classrooms, grounds, performances, sports ground, and vibrant community traditions."
        imageSrc={IMAGES.campusBuilding}
        imageAlt="XYZ School school cultural dance performance on stage"
        imageCaption="Cultural Performance · XYZ School"
      />

      {/* Official Editorial Image Gallery with Lightbox */}
      <ImageGallery
        images={GALLERY_IMAGES}
        title="Photographic Archive"
        subtitle="Moments, spaces, and community celebrations across XYZ School"
      />

      {/* School Videos — add your school's YouTube videos here */}
      <section id="videos" className="py-16 sm:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block mb-1.5 sm:mb-2">
              WATCH OUR SCHOOL
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              The school, on film
            </h2>
            <p className="text-sm sm:text-base text-[#131E18]/70 font-sans mt-2 sm:mt-3 leading-relaxed">
              Add your school's videos here — annual day, sports meet and celebrations, shared on your school's YouTube channel.{' '}
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="text-[#C9A876] font-semibold hover:underline underline-offset-4">
                Watch on YouTube → @yourschool
              </a>
            </p>
          </div>

          {/* Featured video slot — replace VideoPlaceholder with a YouTube iframe */}
          <div className="mb-8 sm:mb-10">
            <VideoPlaceholder label="Your featured video here" />
            <p className="text-xs sm:text-sm text-[#131E18]/70 font-sans mt-3">
              <span className="text-[#C9A876] font-semibold uppercase tracking-[0.18em] text-[10px]">Featured · </span>
              Annual Day Performance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              'Annual Day Performance, Part 2',
              'Sports Meet',
              'Cultural Festival',
              'School Celebration',
              'Annual Report',
            ].map((title) => (
              <div key={title}>
                <VideoPlaceholder label="Your video here" />
                <p className="text-xs sm:text-sm text-[#131E18]/70 font-sans mt-3">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Reels — add your school's reels here */}
      <section id="reels" className="py-16 sm:py-24 bg-[#F5F2EA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block mb-1.5 sm:mb-2">
              REELS FROM OUR SCHOOL
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#131E18] font-normal tracking-tight">
              Life at our school, in reels
            </h2>
            <p className="text-sm sm:text-base text-[#131E18]/70 font-sans mt-2 sm:mt-3 leading-relaxed">
              Add your school's latest reels here — events, sports day and admissions — playing right here, from your school's Instagram.{' '}
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="text-[#C9A876] font-semibold hover:underline underline-offset-4">
                Follow @yourschool on Instagram →
              </a>
            </p>
          </div>

          {/* Reels as cards — replace each placeholder with your own reel video */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { title: 'Annual Day Reel', date: 'Add date' },
              { title: 'Admissions Open Reel', date: 'Add date' },
              { title: 'Annual Sports Day — Day 1', date: 'Add date', img: '/images/sportsday.jpg' },
              { title: 'Annual Sports Day — Day 2', date: 'Add date', img: '/images/sportsday.jpg' },
              { title: 'Cultural Festival Reel', date: 'Add date', img: '/images/dance.jpg' },
            ].map((reel) => (
              <div key={reel.title} className="overflow-hidden border border-[#131E18]/10 bg-white rounded-2xl">
                <div className="relative aspect-video w-full overflow-hidden bg-black rounded-2xl">
                  <img
                    src={reel.img}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover"
                  />
                  <span className="caption-pill absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#131E18] text-white whitespace-nowrap">
                    Your reel here
                  </span>
                  <InstagramBadge href="https://www.instagram.com" label={`${reel.title} on Instagram`} />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-sm sm:text-base font-sans font-medium text-[#131E18]">{reel.title}</p>
                  <p className="text-xs font-sans text-[#131E18]/50 mt-1">{reel.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logical User Journey Next Step */}
      <section className="py-16 sm:py-24 bg-[#F5F2EA] text-center">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-5">
          <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.28em] uppercase text-[#C9A876] block">
            VISIT OUR CAMPUS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#131E18] font-normal">
            See the School in Session
          </h2>
          <p className="text-sm sm:text-base text-[#131E18]/75 font-sans leading-relaxed">
            Photographs offer a glimpse, but visiting our grounds in person conveys the authentic warmth, focus, and energy of our students.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <Link
              to="/admissions/visit"
              className="btn-primary"
            >
              <span>Schedule a Campus Visit</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link
              to="/sports"
              className="btn-secondary"
            >
              Explore Sports Programme
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
