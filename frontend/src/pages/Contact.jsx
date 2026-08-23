import React, { Suspense, lazy } from "react";
import { MapPin, Phone, Mail, Clock, Instagram, Check } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, INSTAGRAM, QUOTE_MAILTO } from "../lib/contact";

// Leaflet is only needed for the map at the bottom of this one page.
const ServiceAreaMap = lazy(() =>
  import("../components/ServiceAreaMap").then((m) => ({ default: m.ServiceAreaMap }))
);

/**
 * No contact form, deliberately. Quote requests leave from the customer's own
 * mail app, which means nothing about getting a lead depends on server-side
 * email being configured, and the reply lands in a thread the customer already
 * has. Do not reintroduce a form without a working transactional sender.
 */
const INCLUDE = [
  "Your name and phone number",
  "The address, or at least the neighbourhood",
  "What the yard needs — cleanup, mulch, sod, stone, planting, fence work",
  "When you'd like it done",
  "A couple of photos of the space, if you can",
];

export default function ContactPage() {
  return (
    <div data-testid="contact-page">
      <PageHero
        eyebrow="Contact"
        title="Email us and we'll quote it."
        subtitle="Fastest is a phone call. Otherwise email us what you need and we'll come back within two business days."
        image="/photos/cedar-hedge-stained-fence-1400.jpg"
        testid="contact-hero"
      />

      <section className="tlb-section bg-[#FCFCFA]" data-testid="contact-section">
        <div className="tlb-container grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <Reveal>
              <div className="border border-[#E2E4DD] p-8 md:p-10 bg-white" data-testid="email-us-card">
                <h2 className="font-heading font-bold text-2xl md:text-4xl text-[#242823] leading-tight">
                  Email us now
                </h2>
                <p className="mt-4 font-body text-base text-[#242823]/80 leading-relaxed">
                  No forms to fill in. The button below opens your own email app with the
                  request already started — add your details, attach a photo or two, and send.
                </p>

                <p className="mt-8 font-sub font-semibold text-sm uppercase tracking-widest text-[#476932]">
                  What to tell us
                </p>
                <ul className="mt-4 space-y-3 font-body text-base text-[#242823]">
                  {INCLUDE.map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <span className="mt-1 flex-shrink-0 w-5 h-5 bg-[#476932] text-white inline-flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href={QUOTE_MAILTO}
                    className="tlb-btn-primary tlb-btn-sheen"
                    data-testid="email-us-cta"
                  >
                    Email us now <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={PHONE_HREF}
                    className="tlb-btn-outline border-[#476932] text-[#476932] hover:bg-[#476932] hover:text-white"
                    data-testid="call-us-cta"
                  >
                    Call {PHONE_DISPLAY}
                  </a>
                </div>

                <p className="mt-6 font-body text-sm text-[#63685E]">
                  Or write to us directly at{" "}
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-[#476932] underline break-all"
                    data-testid="plain-email-link"
                  >
                    {EMAIL}
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-2 space-y-6">
            <Reveal delay={0.1}>
              <div className="bg-[#1F2E16] text-white on-dark p-8" data-testid="contact-info">
                <h2 className="font-heading font-bold text-2xl">Contact info</h2>
                <ul className="mt-6 space-y-5 font-body text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                    <div>Toronto, ON</div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                    <a href={PHONE_HREF} data-testid="contact-phone-link" className="hover:text-[#B3C97F]">
                      {PHONE_DISPLAY}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                    <a
                      href={`mailto:${EMAIL}`}
                      data-testid="contact-email-link"
                      className="hover:text-[#B3C97F] break-all"
                    >
                      {EMAIL}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Instagram className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                    <a
                      href={INSTAGRAM}
                      target="_blank"
                      rel="me noopener"
                      aria-label="Blandi Land on Instagram (@blandi_land)"
                      className="hover:text-[#B3C97F]"
                    >
                      @blandi_land
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                    <div>
                      <div className="font-sub font-semibold uppercase tracking-widest text-xs text-[#B3C97F] mb-1">
                        Response time
                      </div>
                      We'll get back to you within two business days.
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="bg-white border border-[#E2E4DD] p-8" data-testid="service-area">
                <h2 className="font-heading font-bold text-xl text-[#242823]">Service area</h2>
                <p className="mt-3 font-body text-sm text-[#242823]/80 leading-relaxed">
                  Started in Etobicoke and still there most weeks, but the trucks go all over
                  Toronto and beyond. Wherever the job is, we'll come and look at it.
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="pb-20 bg-[#FCFCFA]" data-testid="contact-map-section">
        <div className="tlb-container">
          <div className="border border-[#E2E4DD] overflow-hidden bg-white">
            <Suspense
              fallback={
                <div className="h-[420px] bg-[#F1F2ED] flex items-center justify-center font-body text-sm text-[#63685E]">
                  Loading map…
                </div>
              }
            >
              <ServiceAreaMap />
            </Suspense>
          </div>
          <p className="mt-3 font-body text-xs text-[#63685E]">
            Dashed line shows the approximate area we cover — Toronto and Mississauga. Outside it?
            Ask anyway.
          </p>
        </div>
      </section>
    </div>
  );
}
