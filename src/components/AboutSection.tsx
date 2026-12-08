import { motion } from 'motion/react';
import { ABOUT_SECTION } from '../data/content';
import { STORY_PHOTOS } from '../data/media';
import type { Language } from '../utils/pilgrimage';

interface AboutSectionProps {
  language: Language;
}

export function AboutSection({ language }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-[#070B09] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4A853]">
            {ABOUT_SECTION.chapter[language]}
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-tight text-[#F6F4EF] [text-wrap:balance]">
            <span className="font-sinhala block">{ABOUT_SECTION.heading.si}</span>
            <span className="mt-1 block font-display text-xl sm:text-2xl font-normal italic text-[#D4A853]">
              {ABOUT_SECTION.heading.en}
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#9CA8A2]">
            {ABOUT_SECTION.subheading[language]}
          </p>
        </motion.div>

        {/* Main Asymmetric Editorial Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5 text-[15px] sm:text-base leading-[1.8] text-[#F6F4EF]/88">
              {ABOUT_SECTION.paragraphs[language].map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Verified Unboxed Metrics Row */}
            <div className="grid grid-cols-3 gap-6 border-t border-white/15 pt-7">
              {ABOUT_SECTION.highlights.map((item) => (
                <div key={item.value}>
                  <div className="font-display text-xl sm:text-2xl font-semibold text-[#D4A853] tabular-nums">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-[13px] text-[#9CA8A2] leading-snug">
                    {item.label[language]}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Documentary Photography Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <figure className="sm:col-span-2 relative overflow-hidden rounded-xl border border-white/10 bg-[#0E2920]/40 aspect-[16/10]">
              <img
                src={STORY_PHOTOS.sacredFootprint}
                alt={
                  language === 'si'
                    ? 'උඩ මළුවේ ශ්‍රී පාද පද්මය අභියස වන්දනාව'
                    : 'Monks and pilgrims around the Sacred Footprint at Uda Maluwa'
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 text-xs sm:text-sm text-[#F6F4EF]">
                {language === 'si'
                  ? 'උඩ මළුවේ ශ්‍රී පාද පද්මය අභියස හිමිදිරි පූජාව'
                  : 'Morning reverence around the Sacred Footprint at Uda Maluwa'}
              </figcaption>
            </figure>

            <figure className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0E2920]/40 aspect-[4/3]">
              <img
                src={STORY_PHOTOS.sunriseShadow}
                alt={
                  language === 'si'
                    ? 'ඉර සේවය හා ශ්‍රී පාද ත්‍රිකෝණ ඡායාව'
                    : 'Triangular shadow of Sri Pada at sunrise over the clouds'
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3.5 text-xs text-[#F6F4EF]">
                {language === 'si'
                  ? 'හිමිදිරි ඉර සේවය හා ත්‍රිකෝණ ඡායාව'
                  : 'Ira Sewaya dawn shadow'}
              </figcaption>
            </figure>

            <figure className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0E2920]/40 aspect-[4/3]">
              <img
                src={STORY_PHOTOS.mistyPeak}
                alt={
                  language === 'si'
                    ? 'මීදුම් වලාකුළු අතරින් දිස්වන සමනල ගිර'
                    : 'Sri Pada peak emerging through central highland mist'
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3.5 text-xs text-[#F6F4EF]">
                {language === 'si'
                  ? 'වලාකුළු අතරින් සමනල ගිරි ශිඛරය'
                  : 'Highland mist around the summit'}
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
