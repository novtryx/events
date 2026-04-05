"use client"
import Container from '@/components/layout/Container'
import EventBanner from '@/components/ui/EventBanner'
import Button from '@/components/ui/Button'
import React, { useState } from 'react'
import {
  MdLocationOn,
  MdEmail,
  MdPhone,
  MdLanguage,
  MdCalendarToday,
  MdAccessTime,
  MdDirections,
  MdMap,
  MdInfo,
  MdLocalParking,
  MdTrain,
  MdDirectionsBus,
  MdDirectionsCar,
  MdOpenInNew,
} from 'react-icons/md'
import { FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa'
import TicketCheckoutFlow from '@/components/pages/events/TicketCheckoutFlow'

// ─── Section heading ──────────────────────────────────────────────────────────

const SectionHeading: React.FC<{ icon: React.ReactNode; title: string }> = ({
  icon,
  title,
}) => (
  <div className="flex items-center gap-3 mb-6">
    <span
      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
      style={{ background: 'rgba(0,128,128,0.1)' }}
    >
      <span className="text-[#008080] text-lg">{icon}</span>
    </span>
    <div className="flex items-center gap-3 flex-1">
      <h2
        className="text-lg font-extrabold text-[#36454F] whitespace-nowrap"
        style={{ letterSpacing: '-0.02em' }}
      >
        {title}
      </h2>
      <div
        className="flex-1 h-[1.5px] rounded-full"
        style={{
          background:
            'linear-gradient(to right, rgba(0,128,128,0.25), transparent)',
        }}
      />
    </div>
  </div>
)

// ─── Info pill ────────────────────────────────────────────────────────────────

const InfoPill: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({
  icon,
  label,
  value,
}) => (
  <div
    className="flex items-center gap-3 px-4 py-3 rounded-xl"
    style={{ background: '#f7fbfb', border: '1.5px solid #e8f0f0' }}
  >
    <span
      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
      style={{ background: 'rgba(0,128,128,0.1)' }}
    >
      <span className="text-[#008080] text-base">{icon}</span>
    </span>
    <div className="flex flex-col leading-tight">
      <span className="text-xs text-[#36454F]/40 font-medium">{label}</span>
      <span className="text-sm font-semibold text-[#36454F]">{value}</span>
    </div>
  </div>
)

// ─── Transport card ───────────────────────────────────────────────────────────

const TransportCard: React.FC<{
  icon: React.ReactNode
  mode: string
  detail: string
}> = ({ icon, mode, detail }) => (
  <div
    className="flex flex-col gap-2 p-4 rounded-xl"
    style={{ background: '#f7fbfb', border: '1.5px solid #e8f0f0' }}
  >
    <div className="flex items-center gap-2">
      <span className="text-[#008080] text-xl">{icon}</span>
      <span className="text-sm font-bold text-[#36454F]">{mode}</span>
    </div>
    <p className="text-xs text-[#36454F]/55 leading-relaxed">{detail}</p>
  </div>
)

// ─── Page ─────────────────────────────────────────────────────────────────────

const page = () => {

const [ticketOpen, setTicketOpen] = useState(false)


  return (
    <Container maxWidth="xl">
      <div className="flex flex-col gap-10 py-6 pb-16">

        {/* ══ BANNER ══ */}
        <EventBanner
          title="Afrobeats Night Lagos — The Grand Edition 2025"
          imageUrl="/test.jpeg"
          date="Saturday, April 12 2025"
          time="8:00 PM — 4:00 AM"
          location="Eko Hotel & Suites, Victoria Island, Lagos"
          category="Music & Nightlife"
        />

        {/* ══ MAIN CONTENT GRID ══ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Left column (spans 2) ── */}
          <div className="lg:col-span-2 flex flex-col gap-10">

            {/* ── About This Event ── */}
            <section>
              <SectionHeading icon={<MdInfo />} title="About This Event" />
              <div className="flex flex-col gap-4">
                <p className="text-sm text-[#36454F]/70 leading-relaxed">
                  Get ready for the most anticipated Afrobeats experience of 2025.{' '}
                  <strong className="text-[#36454F] font-semibold">
                    Afrobeats Night Lagos — The Grand Edition
                  </strong>{' '}
                  returns bigger, louder, and more electric than ever. This is not just a
                  party — it&apos;s a cultural movement.
                </p>
                <p className="text-sm text-[#36454F]/70 leading-relaxed">
                  Featuring live performances from top Afrobeats artists, DJ sets that
                  will keep you on the dance floor until 4AM, and a curated experience
                  that blends Nigerian nightlife energy with world-class production.
                  Expect stunning visuals, premium sound systems, and an electric crowd
                  from across Lagos and beyond.
                </p>
                <p className="text-sm text-[#36454F]/70 leading-relaxed">
                  Whether you&apos;re coming for the music, the vibes, or just to be part
                  of something legendary — Afrobeats Night delivers every single time.
                  Dress code is smart casual. Early arrival strongly advised.
                </p>

                {/* Highlights */}
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2 p-4 rounded-xl"
                  style={{ background: 'rgba(0,128,128,0.04)', border: '1.5px solid rgba(0,128,128,0.1)' }}
                >
                  {[
                    'Live Performances',
                    'Premium Bar',
                    'VIP Lounge',
                    'Photo Booth',
                    'Security',
                    'Smart Casual',
                  ].map((h) => (
                    <div key={h} className="flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: '#008080' }}
                      />
                      <span className="text-xs font-medium text-[#36454F]/70">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── Directions ── */}
            <section>
              <SectionHeading icon={<MdDirections />} title="Getting There" />
              <div className="flex flex-col gap-4">

                {/* Venue address block */}
                <div
                  className="flex items-start gap-3 p-4 rounded-xl"
                  style={{ background: '#f7fbfb', border: '1.5px solid #e8f0f0' }}
                >
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: 'rgba(0,128,128,0.1)' }}
                  >
                    <MdMap className="text-[#008080] text-lg" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-[#36454F]">
                      Eko Hotel & Suites
                    </span>
                    <span className="text-xs text-[#36454F]/55 leading-relaxed">
                      Plot 1415 Adetokunbo Ademola Street,
                      <br />
                      Victoria Island, Lagos 101241
                    </span>
                    <a
                      href="https://maps.google.com/?q=Eko+Hotel+Suites+Victoria+Island+Lagos"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#008080] hover:underline"
                    >
                      Open in Google Maps
                      <MdOpenInNew className="text-xs" />
                    </a>
                  </div>
                </div>

                {/* Map embed placeholder */}
                <div
                  className="w-full rounded-xl overflow-hidden relative"
                  style={{
                    height: '220px',
                    border: '1.5px solid #e8f0f0',
                    background: '#f0f6f6',
                  }}
                >
                  <iframe
                    title="Event location"
                    src="https://maps.google.com/maps?q=Eko+Hotel+Suites+Victoria+Island+Lagos&output=embed&z=15"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'saturate(0.7) hue-rotate(140deg) brightness(0.98)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Transport options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <TransportCard
                    icon={<MdDirectionsCar />}
                    mode="By Car"
                    detail="Take Ozumba Mbadiwe Ave or Adetokunbo Ademola St. Ample parking available on-site at ₦500/hr."
                  />
                  <TransportCard
                    icon={<MdDirectionsBus />}
                    mode="By Bus (BRT)"
                    detail="Alight at CMS or Tafawa Balewa Square, then take a short ride to Victoria Island."
                  />
                  <TransportCard
                    icon={<MdTrain />}
                    mode="By Ride-Hailing"
                    detail="Bolt and Uber are readily available. Search 'Eko Hotel Victoria Island' for accurate drop-off."
                  />
                  <TransportCard
                    icon={<MdLocalParking />}
                    mode="Parking"
                    detail="On-site parking at Eko Hotel. Overflow parking available at adjacent lots. Arrive early."
                  />
                </div>
              </div>
            </section>
          </div>

          {/* ── Right column ── */}
          <div className="flex flex-col gap-6">

            {/* Event quick info */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: '1.5px solid #e8f0f0', boxShadow: '0 4px 20px rgba(0,128,128,0.07)' }}
            >
              <div
                className="px-5 py-3.5 bg-[#008080]"
                
              >
                <p className="text-white font-bold text-sm tracking-wide">Event Details</p>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <InfoPill icon={<MdCalendarToday />} label="Date" value="Saturday, April 12 2025" />
                <InfoPill icon={<MdAccessTime />} label="Time" value="8:00 PM — 4:00 AM" />
                <InfoPill icon={<MdLocationOn />} label="Venue" value="Eko Hotel & Suites, VI" />
              </div>
            </div>

            {/* ── Contact Us ── */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: '1.5px solid #e8f0f0', boxShadow: '0 4px 20px rgba(0,128,128,0.07)' }}
            >
              <div
                className="px-5 py-3.5 bg-[#008080]"
              >
                <p className="text-white font-bold text-sm tracking-wide">Contact Organiser</p>
              </div>

              <div className="p-4 flex flex-col gap-3">
                {/* Organiser */}
                <div className="flex items-center gap-3 pb-3" style={{ borderBottom: '1px solid #f0f6f6' }}>
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-sm shrink-0"
                    style={{ background: 'linear-gradient(135deg, #008080, #36454F)' }}
                  >
                    AP
                  </span>
                  <div className="flex flex-col leading-tight">
                    <span className="text-sm font-bold text-[#36454F]">Afropulse Events</span>
                    <span className="text-xs text-[#36454F]/40">Official Organiser</span>
                  </div>
                </div>

                {/* Contact links */}
                {[
                  { icon: <MdEmail />, label: 'info@afropulse.com', href: 'mailto:info@afropulse.com' },
                  { icon: <MdPhone />, label: '+234 800 123 4567', href: 'tel:+2348001234567' },
                  { icon: <MdLanguage />, label: 'afropulse.com', href: 'https://afropulse.com' },
                ].map(({ icon, label, href }) => (
                  <a
                    key={href}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors duration-150 hover:bg-[#008080]/5 group"
                    style={{ border: '1px solid transparent' }}
                  >
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[#008080]"
                      style={{ background: 'rgba(0,128,128,0.1)' }}
                    >
                      {icon}
                    </span>
                    <span className="text-xs font-medium text-[#36454F]/70 group-hover:text-[#008080] transition-colors duration-150">
                      {label}
                    </span>
                  </a>
                ))}

                {/* Social */}
                <div className="flex items-center gap-2 pt-1" style={{ borderTop: '1px solid #f0f6f6' }}>
                  <span className="text-xs text-[#36454F]/35 font-medium mr-1">Follow:</span>
                  {[
                    { icon: <FaInstagram />, href: 'https://instagram.com/afropulse', color: '#E1306C' },
                    { icon: <FaTwitter />,   href: 'https://twitter.com/afropulse',   color: '#1DA1F2' },
                    { icon: <FaWhatsapp />,  href: 'https://wa.me/2348001234567',     color: '#25D366' },
                  ].map(({ icon, href, color }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150 hover:scale-110"
                      style={{ background: 'rgba(0,128,128,0.07)', color }}
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button
             onClick={() => setTicketOpen(true)}
             variant="primary" fullWidth size="lg">
              Get Tickets
            </Button>
            <p className="text-center text-xs text-[#36454F]/30 -mt-3">
              Secure checkout · Instant confirmation
            </p>
          </div>
        </div>
      </div>


      <TicketCheckoutFlow
        isOpen={ticketOpen}
        onClose={() => setTicketOpen(false)}
        eventTitle="Afrobeats Night Lagos — The Grand Edition 2025"
        tickets={[
          { id: "early", name: "Early Bird", price: 3000, available: 8, description: "Limited spots" },
          { id: "regular", name: "Regular", price: 5000, available: 120 },
          { id: "vip", name: "VIP", price: 15000, available: 20, description: "Backstage access" },
        ]}
        onConfirm={async ({ selections, buyer, recipients }) => {
          // await createOrder({ selections, buyer, recipients });
          console.log("selections==", selections)
          console.log("buyer===", buyer)
          console.log("recipients===", recipients)


        }}
      />
    </Container>
  )
}

export default page