import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, ChevronDown } from "lucide-react";
import { ContactForm } from "@/components/content/ContactForm";
import skinConfig from "@/skin.config";

export const metadata: Metadata = {
  title: `Contact Us | ${skinConfig.brandName}`,
  description: `Get in touch with ${skinConfig.brandName}. Multiple locations across Dallas. Reserve a unit, ask about pricing, or schedule a visit.`,
};

const locations = [
  {
    name: "Theme1 – Uptown Dallas",
    address: "2300 N Field St, Dallas, TX 75201",
    phone: "(214) 555-0181",
    email: "uptown@theme1storage.com",
    officeHours: "Mon–Fri: 9am–6pm · Sat: 9am–5pm · Sun: 10am–4pm",
    gateAccess: "6am–10pm daily",
    mapUrl: "https://maps.google.com/?q=2300+N+Field+St+Dallas+TX",
  },
  {
    name: "Theme1 – Plano",
    address: "4501 W Plano Pkwy, Plano, TX 75093",
    phone: "(972) 555-0224",
    email: "plano@theme1storage.com",
    officeHours: "Mon–Fri: 9am–6pm · Sat: 9am–5pm · Sun: Closed",
    gateAccess: "6am–10pm daily",
    mapUrl: "https://maps.google.com/?q=4501+W+Plano+Pkwy+Plano+TX",
  },
  {
    name: "Theme1 – Irving",
    address: "750 W Airport Fwy, Irving, TX 75062",
    phone: "(972) 555-0391",
    email: "irving@theme1storage.com",
    officeHours: "Mon–Sat: 9am–5:30pm · Sun: 10am–3pm",
    gateAccess: "6am–10pm daily",
    mapUrl: "https://maps.google.com/?q=750+W+Airport+Fwy+Irving+TX",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section
        data-nocms-component="contact-hero"
        className="bg-primary py-20 lg:py-24 text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(232,146,44,0.12),_transparent_60%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h1
            data-role="heading"
            className="font-heading text-4xl sm:text-5xl font-bold leading-tight tracking-tight"
          >
            Contact us
          </h1>
          <p data-role="subheading" className="mt-4 text-xl text-white/75 max-w-xl mx-auto">
            Reserve a unit, ask about pricing, or check on a rental — real people answer our phones.
          </p>
        </div>
      </section>

      {/* Location Selector + Contact Cards */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-text mb-8" data-role="heading-2">
            Our locations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {locations.map((loc) => (
              <div key={loc.name} className="bg-surface rounded-xl p-6 border border-text/10 shadow-sm">
                <h3 className="font-heading text-base font-bold text-text mb-1" data-role="heading-3">{loc.name}</h3>
                <p className="text-muted text-sm mb-4" data-role="text">{loc.address}</p>
                <div className="space-y-2 text-sm">
                  <a href={`tel:${loc.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 text-primary hover:underline font-medium">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {loc.phone}
                  </a>
                  <a href={`mailto:${loc.email}`} className="flex items-center gap-2 text-primary hover:underline">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {loc.email}
                  </a>
                  <div className="flex items-start gap-2 text-muted">
                    <Clock className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p data-role="text-2">{loc.officeHours}</p>
                      <p className="text-xs mt-0.5" data-role="text-7">Gate: {loc.gateAccess}</p>
                    </div>
                  </div>
                </div>
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline" data-role="text-8"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Get directions
                </a>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="font-heading text-2xl font-bold text-text mb-6" data-role="heading-4">
                Send a message
              </h2>
              <p className="text-muted mb-8 leading-relaxed" data-role="text-3">
                Fill out the form and we&apos;ll respond within one business day. For urgent matters, call the location nearest you directly.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text" data-role="heading-5">Main line</h3>
                    <a href={`tel:${(skinConfig.contactPhone ?? "").replace(/[^\d+]/g, "")}`} className="text-primary hover:underline font-medium">
                      {skinConfig.contactPhone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text" data-role="heading-6">Email</h3>
                    <a href={`mailto:${skinConfig.contactEmail}`} className="text-primary hover:underline">
                      {skinConfig.contactEmail}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text" data-role="heading-7">Office hours</h3>
                    <p className="text-muted text-sm" data-role="text-4">Mon–Fri: 9:00 AM – 6:00 PM</p>
                    <p className="text-muted text-sm" data-role="text-5">Saturday: 9:00 AM – 5:00 PM</p>
                    <p className="text-muted text-sm" data-role="text-6">Sunday: 10:00 AM – 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <ContactForm
                heading="How can we help?"
                description="We typically respond within a few hours during business hours."
                fields={[
                  { name: "location", label: "Which location?", type: "select", options: ["Uptown Dallas", "Plano", "Irving", "Not sure yet"] },
                  { name: "name", label: "Full name", type: "text", required: true, placeholder: "Your full name" },
                  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" },
                  { name: "phone", label: "Phone", type: "tel", placeholder: "(555) 000-0000" },
                  {
                    name: "inquiry",
                    label: "Inquiry type",
                    type: "select",
                    options: [
                      "General question",
                      "Reserve a unit",
                      "Billing or payment",
                      "Moving in / moving out",
                      "Other",
                    ],
                  },
                  { name: "message", label: "Message", type: "textarea", placeholder: "How can we help?" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="h-80 bg-secondary/20 relative overflow-hidden" aria-label="Map showing all locations">
        <div className="absolute inset-0 flex items-center justify-center flex-col gap-3">
          <MapPin className="h-10 w-10 text-primary" aria-hidden="true" />
          <p className="text-text font-semibold text-lg" data-role="subheading-2">3 locations across the Dallas–Fort Worth area</p>
          <a
            href="https://maps.google.com/?q=Theme1+Storage+Dallas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-md text-sm hover:bg-primary/90 transition" data-role="cta"
          >
            Open in Google Maps
          </a>
        </div>
      </section>
    </>
  );
}
