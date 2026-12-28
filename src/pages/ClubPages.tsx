import React, { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { CLUB_INFO } from '../data/padelxData';
import { CATALOG_IMAGES, SITE_PAGES } from '../data/catalogData';
import { SafeImage } from '../components/SafeImage';
import { AppLink } from '../lib/router';

const InquiryForm: React.FC<{
  heading: string;
  subtext: string;
  subjectLabel: string;
  options?: string[];
}> = ({ heading, subtext, subjectLabel, options }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selection, setSelection] = useState(options?.[0] || '');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[28px] bg-[#111315] text-white p-8 text-center">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#D4FA53] text-[#111315] mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </span>
        <h3 className="mt-4 text-xl font-medium">Enquiry received</h3>
        <p className="mt-2 text-xs text-white/75 max-w-sm mx-auto leading-relaxed">
          Thank you, {name}. Our Somerset West team will reach out to {email} shortly, or call us
          directly on {CLUB_INFO.phoneDisplay}.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setEmail('');
            setPhone('');
            setMessage('');
          }}
          className="mt-5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-5 py-2.5 cursor-pointer transition-colors"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] bg-[#F5F6F7] border border-slate-100 p-6 sm:p-8 space-y-4"
    >
      <div>
        <h3 className="text-xl font-medium tracking-tight text-[#111315]">{heading}</h3>
        <p className="mt-1 text-xs text-slate-500">{subtext}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">Full name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0A5FA8]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0A5FA8]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="072 000 0000"
            className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0A5FA8]"
          />
        </div>
        {options && options.length > 0 && (
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              {subjectLabel}
            </label>
            <select
              value={selection}
              onChange={(e) => setSelection(e.target.value)}
              className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0A5FA8]"
            >
              {options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
          Details / Preferred dates
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us more about your booking or requirements..."
          className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#0A5FA8]"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#111315] hover:bg-[#D4FA53] text-white hover:text-[#111315] text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3 transition-colors cursor-pointer"
      >
        <span>Submit Enquiry</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </button>
    </form>
  );
};

export const CoachingPage: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => (
  <div className="w-full">
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A5FA8]">
          PadelX Academy
        </p>
        <h1 className="mt-2 text-[34px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111315]">
          Private &amp; Group Coaching
        </h1>
        <p className="mt-4 text-sm text-slate-500 leading-relaxed max-w-lg">
          Build sharper technique, court positioning, and match confidence with professional coaches
          (including Coach Tiaan and the PadelX coaching team) on our indoor courts at Somerset
          Crossing.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="rounded-full bg-[#D4FA53] hover:bg-[#C3EC3D] text-[#111315] text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3 cursor-pointer transition-colors"
          >
            Book a Session
          </button>
          <a
            href={CLUB_INFO.phoneHref}
            className="rounded-full bg-[#F5F6F7] hover:bg-slate-200 text-[#111315] text-xs font-semibold px-6 py-3 transition-colors tabular-nums"
          >
            Call {CLUB_INFO.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="lg:col-span-6 rounded-[28px] overflow-hidden aspect-[4/3] bg-[#111315] shadow-lg">
        <SafeImage
          src={CATALOG_IMAGES.coaching}
          alt="Padel coaching session at PadelX Somerset West"
          fallbackLabel="PadelX Coaching"
          className="w-full h-full object-cover"
        />
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-5">
      {[
        {
          title: '1-on-1 Private Lessons',
          desc: 'Personalized technical drills focused on volleys, bandejas, glass defense, and tactical match play.',
          meta: '60 min • All levels',
        },
        {
          title: 'Group & Partner Clinics',
          desc: 'Small-group sessions for 2–4 players sharing court time, match scenarios, and live point coaching.',
          meta: '60–90 min • 2–4 players',
        },
        {
          title: 'Junior Development',
          desc: 'Fun, structured fundamentals helping younger players develop coordination, sportsmanship, and confidence.',
          meta: 'Ages 7+ • Indoor safe play',
        },
      ].map((tier) => (
        <div
          key={tier.title}
          className="rounded-[24px] bg-[#F5F6F7] border border-slate-100 p-6 flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#D4FA53] text-[#111315]">
              <Trophy className="w-4 h-4" />
            </span>
            <h2 className="mt-4 text-lg font-medium text-[#111315]">{tier.title}</h2>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">{tier.desc}</p>
          </div>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-[#0A5FA8]">
            {tier.meta}
          </p>
        </div>
      ))}
    </section>

    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
      <InquiryForm
        heading="Request coaching availability"
        subtext="Choose your preferred format and our team will match you with a coach at Somerset West."
        subjectLabel="Session type"
        options={['1-on-1 Private Lesson', 'Partner Session (2 players)', 'Group Clinic (3–4 players)', 'Junior Coaching']}
      />
    </section>
  </div>
);

export const CorporateEventsPage: React.FC = () => (
  <div className="w-full">
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A5FA8]">
          Team Building &amp; Functions
        </p>
        <h1 className="mt-2 text-[34px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111315]">
          Corporate Events at PadelX
        </h1>
        <p className="mt-4 text-sm text-slate-500 leading-relaxed max-w-lg">
          Host an unforgettable company social, client day, or team-building tournament indoors at
          Somerset Crossing. Weather-proof courts, racket rentals, court-side lounge seating, and
          eatery &amp; bar hospitality included.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 max-w-md text-xs">
          {[
            { icon: Users, text: '8 to 60+ guests' },
            { icon: Shield, text: 'All-weather indoor courts' },
            { icon: Sparkles, text: 'Eatery & drinks lounge' },
            { icon: Calendar, text: 'Custom tournament format' },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-2 rounded-xl bg-[#F5F6F7] px-3 py-2.5 text-[#111315] font-medium"
            >
              <item.icon className="w-4 h-4 text-[#0A5FA8] shrink-0" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-6 rounded-[28px] overflow-hidden aspect-[4/3] bg-[#111315] shadow-lg">
        <SafeImage
          src={CATALOG_IMAGES.eatery}
          alt="PadelX lounge and eatery hosting corporate events"
          fallbackLabel="Corporate Events"
          className="w-full h-full object-cover"
        />
      </div>
    </section>

    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
      <InquiryForm
        heading="Plan your corporate event"
        subtext="Tell us your team size and preferred date and we will build a tailored package."
        subjectLabel="Group size"
        options={['8–16 guests', '17–32 guests', '33–50 guests', '50+ guests (full club)']}
      />
    </section>
  </div>
);

export const KidsPartiesPage: React.FC = () => (
  <div className="w-full">
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A5FA8]">
          Safe Indoor Celebrations
        </p>
        <h1 className="mt-2 text-[34px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111315]">
          Kids&apos; Birthday Parties
        </h1>
        <p className="mt-4 text-sm text-slate-500 leading-relaxed max-w-lg">
          Give your kids an active, stress-free birthday party indoors at PadelX Somerset West. Our
          team handles court setup, junior equipment, fun games, and dedicated seating for parents
          near our eatery and lounge.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {['Junior Rackets Included', 'Dedicated Play Area', 'Weather-Proof Indoor', 'Food & Drink Options'].map(
            (pill) => (
              <span
                key={pill}
                className="rounded-full bg-[#D4FA53]/55 text-[#111315] text-[11px] font-semibold px-3.5 py-1.5"
              >
                {pill}
              </span>
            )
          )}
        </div>
      </div>

      <div className="lg:col-span-6 rounded-[28px] overflow-hidden aspect-[4/3] bg-[#111315] shadow-lg">
        <SafeImage
          src={CATALOG_IMAGES.kidsParty}
          alt="Kids playing padel during a birthday party at PadelX"
          fallbackLabel="Kids Birthday Parties"
          className="w-full h-full object-cover"
        />
      </div>
    </section>

    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
      <InquiryForm
        heading="Book a kids' birthday party"
        subtext="Share the birthday date and expected number of kids so our team can confirm availability."
        subjectLabel="Party package"
        options={['Up to 10 kids', '11–18 kids', '19–25 kids', 'Custom party package']}
      />
    </section>
  </div>
);

export const CourtsForSalePage: React.FC = () => (
  <div className="w-full">
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A5FA8]">
          Official Drop Shot Supplier
        </p>
        <h1 className="mt-2 text-[34px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111315]">
          Drop Shot Panoramic Padel Courts
        </h1>
        <p className="mt-4 text-sm text-slate-500 leading-relaxed max-w-lg">
          Supply and installation of professional-grade panoramic padel courts for residential
          estates, hotels, schools, and commercial clubs across South Africa — identical to the
          courts played on daily at PadelX Somerset West.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={CLUB_INFO.phoneHref}
            className="rounded-full bg-[#D4FA53] hover:bg-[#C3EC3D] text-[#111315] text-xs font-semibold uppercase tracking-[0.08em] px-6 py-3 transition-colors tabular-nums"
          >
            Speak to Sales: {CLUB_INFO.phoneDisplay}
          </a>
          <AppLink
            to={SITE_PAGES.contact}
            className="rounded-full bg-[#F5F6F7] hover:bg-slate-200 text-[#111315] text-xs font-semibold px-6 py-3 transition-colors"
          >
            Visit Our Courts
          </AppLink>
        </div>
      </div>

      <div className="lg:col-span-6 rounded-[28px] overflow-hidden aspect-[4/3] bg-[#111315] shadow-lg">
        <SafeImage
          src={CATALOG_IMAGES.dropshotCourt}
          alt="Drop Shot panoramic padel court supplied by PadelX South Africa"
          fallbackLabel="Drop Shot Panoramic Court"
          className="w-full h-full object-cover"
        />
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { label: 'Steel Structure', value: 'Q235 Steel', detail: 'High-strength corrosion-resistant frame built for long-term commercial play.' },
        { label: 'Glass Panels', value: '12 mm Tempered', detail: 'Panoramic safety glass engineered for clarity, bounce consistency, and impact strength.' },
        { label: 'Playing Surface', value: 'CURLY Turf', detail: 'High-density texturized monofilament turf matching tournament bounce characteristics.' },
        { label: 'Lighting System', value: '8 × 200W LED', detail: 'Bright, even glare-free illumination for extended indoor and evening matches.' },
      ].map((spec) => (
        <div
          key={spec.label}
          className="rounded-[24px] bg-[#F5F6F7] border border-slate-100 p-6"
        >
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0A5FA8]">
            {spec.label}
          </p>
          <p className="mt-2 text-2xl font-medium tracking-tight text-[#111315] tabular-nums">
            {spec.value}
          </p>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">{spec.detail}</p>
        </div>
      ))}
    </section>

    <section className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
      <InquiryForm
        heading="Request a court quotation"
        subtext="Share your site location and number of courts for supply and installation pricing."
        subjectLabel="Project type"
        options={['Residential / Private Estate', 'Commercial Club', 'Hotel / Resort', 'School / Sports Complex']}
      />
    </section>
  </div>
);

export const ContactPage: React.FC = () => (
  <div className="w-full">
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A5FA8]">
        Visit Us
      </p>
      <h1 className="mt-2 text-[34px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111315]">
        Contact PadelX Somerset West
      </h1>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          {[
            { icon: MapPin, label: 'Address', value: CLUB_INFO.address },
            { icon: Clock, label: 'Opening Hours', value: CLUB_INFO.hours },
            { icon: Phone, label: 'Phone / WhatsApp', value: CLUB_INFO.phoneDisplay, href: CLUB_INFO.phoneHref },
            { icon: Mail, label: 'Email', value: CLUB_INFO.email, href: `mailto:${CLUB_INFO.email}` },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-[20px] bg-[#F5F6F7] border border-slate-100 p-5 flex items-start gap-3.5"
            >
              <span className="w-10 h-10 rounded-xl bg-[#D4FA53] text-[#111315] flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-1 block text-sm font-semibold text-[#111315] hover:text-[#0A5FA8] tabular-nums"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-medium text-[#111315]">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7">
          <InquiryForm
            heading="Send us a message"
            subtext="Questions about orders, court rentals, coaching, or events? We reply promptly."
            subjectLabel="Topic"
            options={['General Enquiry', 'Pro Shop Order', 'Court Booking', 'Coaching', 'Events / Parties']}
          />
        </div>
      </div>
    </section>
  </div>
);

export const LegalPage: React.FC<{ mode: 'privacy' | 'terms' }> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';
  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 pt-12 pb-20">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A5FA8]">
        Legal &amp; Policies
      </p>
      <h1 className="mt-2 text-[32px] sm:text-[42px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111315]">
        {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
      </h1>
      <p className="mt-2 text-xs text-slate-400">PadelX South Africa • {CLUB_INFO.address}</p>

      <div className="mt-8 space-y-6 text-sm text-slate-600 leading-relaxed">
        {isPrivacy ? (
          <>
            <p>
              PadelX South Africa respects your privacy and handles personal information in line with
              South Africa&apos;s Protection of Personal Information Act (POPIA).
            </p>
            <p>
              Information submitted through our store, court booking enquiries, coaching requests,
              or event forms is used strictly to fulfill your orders, confirm bookings, and provide
              customer support.
            </p>
            <p>
              To request access to or deletion of your personal details, email us at{' '}
              <a href={`mailto:${CLUB_INFO.email}`} className="text-[#0A5FA8] underline">
                {CLUB_INFO.email}
              </a>
              .
            </p>
          </>
        ) : (
          <>
            <p>
              All product prices displayed on PadelX South Africa are listed in South African Rand
              (ZAR) and are subject to stock availability at our Somerset West store and warehouse.
            </p>
            <p>
              Court bookings, private coaching sessions, and hosted event reservations are confirmed
              upon approval and subject to club cancellation terms communicated at booking.
            </p>
            <p>
              For returns, warranty claims, or order questions, contact our team at{' '}
              <a href={`mailto:${CLUB_INFO.email}`} className="text-[#0A5FA8] underline">
                {CLUB_INFO.email}
              </a>{' '}
              or {CLUB_INFO.phoneDisplay}.
            </p>
          </>
        )}
      </div>
    </article>
  );
};
