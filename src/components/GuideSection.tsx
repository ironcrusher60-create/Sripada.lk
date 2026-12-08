import { motion } from 'motion/react';
import {
  Calendar,
  Shirt,
  Droplets,
  CloudFog,
  Home,
  Leaf,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { GUIDE_CARDS, type GuideCardItem } from '../data/content';
import type { Language } from '../utils/pilgrimage';

interface GuideSectionProps {
  language: Language;
}

function GuideIcon({ iconKey }: { iconKey: GuideCardItem['iconKey'] }) {
  const cls = 'h-5 w-5 text-[#D4A853] shrink-0';
  switch (iconKey) {
    case 'calendar':
      return <Calendar className={cls} />;
    case 'clothing':
      return <Shirt className={cls} />;
    case 'water':
      return <Droplets className={cls} />;
    case 'cloud':
      return <CloudFog className={cls} />;
    case 'home':
      return <Home className={cls} />;
    case 'leaf':
      return <Leaf className={cls} />;
    case 'heart':
      return <HeartHandshake className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
  }
}

export function GuideSection({ language }: GuideSectionProps) {
  return (
    <section
      id="guide"
      className="relative bg-[#070B09] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4A853]">
            {language === 'si'
              ? 'තෙවන පරිච්ඡේදය · වන්දනා තොරතුරු මධ්‍යස්ථානය'
              : 'Chapter III · Pilgrimage Information Center'}
          </p>
          <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#F6F4EF] [text-wrap:balance]">
            {language === 'si'
              ? 'කරුණා කිරීමට පෙර දැනගත යුතු කරුණු'
              : 'Essential Guidance for Pilgrims'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#9CA8A2]">
            {language === 'si'
              ? 'සුවදායී, ආරක්ෂිත හා ගෞරවනීය ශ්‍රී පාද වන්දනාවක් සඳහා ප්‍රායෝගික මාර්ගෝපදේශ.'
              : 'Practical, respectful, and accurate preparation advice for climbing Sri Pada responsibly.'}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {GUIDE_CARDS.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col rounded-xl border border-white/10 bg-[#0D1612] p-5 hover:border-[#D4A853]/35 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E2920] border border-[#D4A853]/25">
                  <GuideIcon iconKey={card.iconKey} />
                </span>
                <h3 className="text-base font-semibold text-[#F6F4EF] leading-snug">
                  {card.title[language]}
                </h3>
              </div>

              <p className="mt-3.5 text-xs sm:text-[13px] font-medium text-[#D4A853]/95 leading-relaxed">
                {card.summary[language]}
              </p>

              <ul className="mt-3.5 space-y-2 border-t border-white/10 pt-3.5 text-xs sm:text-[13px] leading-relaxed text-[#9CA8A2]">
                {card.points[language].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 rounded-full bg-[#D4A853] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
