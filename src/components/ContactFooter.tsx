import { useState } from 'react';
import { ArrowUp, CheckCircle2, Send } from 'lucide-react';
import { NAV_ITEMS, SITE_BRAND } from '../data/content';
import { validateContactInput, type Language } from '../utils/pilgrimage';

interface ContactFooterProps {
  language: Language;
}

export function ContactFooter({ language }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Pilgrimage Information');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    setConfirmationRef(null);

    const validation = validateContactInput(
      { name, email, topic, message },
      language
    );
    if (!validation.valid) {
      setErrors(validation.errors as Record<string, string>);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setServerError(
          data.error ??
            (language === 'si'
              ? 'පණිවිඩය යැවීමේදී දෝෂයක් ඇති විය.'
              : 'Unable to send your message right now.')
        );
        return;
      }

      setConfirmationRef(data.referenceId ?? 'SPJ-SENT');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setServerError(
        language === 'si'
          ? 'ජාල සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.'
          : 'Network error. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="contact"
        className="relative bg-[#070B09] py-20 sm:py-28 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4A853]">
                {language === 'si'
                  ? 'සත්වන පරිච්ඡේදය · සම්බන්ධ වන්න'
                  : 'Chapter VII · Connect'}
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight text-[#F6F4EF] [text-wrap:balance]">
                {language === 'si'
                  ? 'ශ්‍රී පාද වන්දනා විමසීම්'
                  : 'Pilgrimage Inquiries & Reflections'}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9CA8A2]">
                {language === 'si'
                  ? 'වන්දනා මාර්ග, සිරිපා වාරයේ පොදු තොරතුරු හෝ මෙම ඩිජිටල් අත්දැකීම පිළිබඳ ඔබේ අදහස් හා විමසීම් මෙතැනින් යොමු කරන්න.'
                  : 'Share your questions regarding Sri Pada routes, seasonal travel planning, or reflections on this digital pilgrimage showcase.'}
              </p>

              <div className="mt-8 border-t border-white/10 pt-6 space-y-3 text-sm text-[#9CA8A2]">
                <div>
                  <span className="block text-xs text-[#D4A853]">
                    {language === 'si' ? 'ව්‍යාපෘති නිර්මාණය' : 'Creative Direction & Development'}
                  </span>
                  <span className="mt-1 block font-medium text-[#F6F4EF]">
                    {SITE_BRAND.agencyName}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#9CA8A2]">
                  {language === 'si'
                    ? 'හදිසි ආරක්ෂක හෝ කාලගුණික තත්ත්වයන් සඳහා සැමවිටම ප්‍රදේශයේ පොලිස් ස්ථාන හා නිල ආපදා කළමනාකරණ නිවේදන අනුගමනය කරන්න.'
                    : 'For urgent trail conditions during your climb, always follow local police, wildlife sanctuary, and official Sri Pada administrative notices.'}
                </p>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0D1612] p-6 sm:p-8">
              {confirmationRef ? (
                <div
                  role="status"
                  className="rounded-xl border border-[#D4A853]/40 bg-[#0E2920]/60 p-6 text-center"
                >
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#D4A853]" />
                  <h3 className="mt-3 text-lg font-semibold text-[#F6F4EF]">
                    {language === 'si'
                      ? 'ඔබේ පණිවිඩය සාර්ථකව යොමු කෙරිණි'
                      : 'Your Inquiry Has Been Received'}
                  </h3>
                  <p className="mt-2 text-sm text-[#9CA8A2]">
                    {language === 'si'
                      ? `යොමු අංකය: ${confirmationRef} — තෙරුවන් සරණයි, කරුණාවයි.`
                      : `Reference: ${confirmationRef} — Thank you for connecting with Sri Pada Journey.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmationRef(null)}
                    className="mt-5 inline-flex min-h-[42px] items-center rounded-lg border border-white/20 px-4 py-2 text-xs sm:text-sm font-medium text-[#F6F4EF] hover:border-[#D4A853] cursor-pointer"
                  >
                    {language === 'si'
                      ? 'තවත් පණිවිඩයක් යවන්න'
                      : 'Send Another Message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#F6F4EF]/90 mb-1.5"
                      >
                        {language === 'si' ? 'සම්පූර්ණ නම' : 'Full Name'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={
                          language === 'si' ? 'ඔබේ නම' : 'Your full name'
                        }
                        className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#070B09] px-3.5 py-2.5 text-sm text-[#F6F4EF] placeholder:text-[#9CA8A2]/50 focus:border-[#D4A853] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-amber-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#F6F4EF]/90 mb-1.5"
                      >
                        {language === 'si' ? 'විද්‍යුත් තැපෑල' : 'Email Address'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#070B09] px-3.5 py-2.5 text-sm text-[#F6F4EF] placeholder:text-[#9CA8A2]/50 focus:border-[#D4A853] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-amber-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-medium text-[#F6F4EF]/90 mb-1.5"
                    >
                      {language === 'si' ? 'විමසීම් විෂය' : 'Topic'}
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-[44px] rounded-lg border border-white/15 bg-[#070B09] px-3.5 py-2.5 text-sm text-[#F6F4EF] focus:border-[#D4A853] focus:outline-none"
                    >
                      <option value="Pilgrimage Information">
                        {language === 'si'
                          ? 'වන්දනා තොරතුරු සහ සූදානම'
                          : 'Pilgrimage Information & Preparation'}
                      </option>
                      <option value="Routes">
                        {language === 'si'
                          ? 'වන්දනා මාර්ග පිළිබඳ විමසීම'
                          : 'Pilgrimage Routes'}
                      </option>
                      <option value="Media & Photography">
                        {language === 'si'
                          ? 'ඡායාරූප හා වීඩියෝ'
                          : 'Media & Photography'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#F6F4EF]/90 mb-1.5"
                    >
                      {language === 'si' ? 'ඔබේ පණිවිඩය' : 'Message'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        language === 'si'
                          ? 'ඔබේ විමසීම මෙහි ලියන්න…'
                          : 'Write your message or question here…'
                      }
                      className="w-full rounded-lg border border-white/15 bg-[#070B09] px-3.5 py-2.5 text-sm text-[#F6F4EF] placeholder:text-[#9CA8A2]/50 focus:border-[#D4A853] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-amber-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <p className="text-xs text-amber-400" role="alert">
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#D4A853] px-5 py-2.5 text-sm font-semibold text-[#070B09] hover:bg-[#e1b866] transition-colors cursor-pointer disabled:opacity-70"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitting
                        ? language === 'si'
                          ? 'යවමින් පවතී…'
                          : 'Sending…'
                        : language === 'si'
                          ? 'පණිවිඩය යවන්න'
                          : 'Send Message'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Premium Agency Footer */}
      <footer className="bg-[#050806] border-t border-white/10 py-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="font-display text-2xl font-semibold text-[#F6F4EF]">
                {SITE_BRAND.englishName}
              </div>
              <div className="mt-1 font-sinhala text-base text-[#D4A853]">
                {SITE_BRAND.sinhalaName}
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9CA8A2]">
                Discover the sacred beauty, spiritual heritage, and unforgettable
                pilgrimage experience of Sri Pada, Sri Lanka.
              </p>
              <p className="mt-3 text-xs text-[#D4A853]/90">
                {SITE_BRAND.sinhalaSlogan} · {SITE_BRAND.englishSlogan}
              </p>
            </div>

            <div className="md:col-span-5">
              <h3 className="text-xs font-semibold tracking-wide text-[#F6F4EF] mb-4">
                {language === 'si' ? 'වෙබ් අඩවි සැරිසැරීම' : 'Navigation'}
              </h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#9CA8A2]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="hover:text-[#D4A853] transition-colors"
                    >
                      {item.label[language]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 flex md:justify-end items-start">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-[#0E2920]/60 px-4 py-2 text-xs font-medium text-[#F6F4EF] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowUp className="h-4 w-4" />
                <span>{language === 'si' ? 'ඉහළට' : 'Back to Top'}</span>
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9CA8A2]">
            <span>© 2026 Sri Pada Journey | Website by Rusiru Creatives</span>
            <span className="text-[#F6F4EF]/85">
              Website Designed &amp; Developed by Rusiru Creatives
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
