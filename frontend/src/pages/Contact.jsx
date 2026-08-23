import React, { useState } from "react";
import axios from "axios";
import { Toaster, toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Instagram } from "lucide-react";
import { PageHero } from "../components/PageHero";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SERVICE_OPTIONS = [
  "Yard cleanups & junk removal",
  "Mulch",
  "Flowerbed maintenance",
  "Garden design & planting",
  "Tree & shrub installation",
  "River rock & interlock",
  "Fence staining & repair",
  "Pressure washing",
  "Sod",
  "Lawn overseeding",
  "Hedge & cedar trimming",
  "Pest spray",
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email and message.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Thanks! We'll reach out shortly.");
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again or call (437) 922-8301.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="contact-page">
      <Toaster position="top-right" richColors />
      <PageHero
        eyebrow="Contact"
        title="Request a free quote."
        subtitle="The fastest way to reach us is a phone call. The form below works too — we reply within a day."
        image="/photos/cedar-hedge-stained-fence-1400.jpg"
        testid="contact-hero"
      />

      <section className="tlb-section bg-[#FCFCFA]" data-testid="contact-section">
        <div className="tlb-container grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <div className="border border-[#E2E4DD] p-8 md:p-10 bg-white">
              <h2 className="font-heading font-bold text-3xl text-[#242823]">Get a free quote</h2>
              <p className="mt-3 font-body text-[#63685E]">Send us a note or a photo of the space and we'll come back to you.</p>

              {submitted ? (
                <div className="mt-8 bg-[#F1F2ED] border-l-8 border-[#476932] p-6 flex items-start gap-4" data-testid="contact-success">
                  <CheckCircle2 className="w-8 h-8 text-[#476932] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading font-bold text-xl text-[#242823]">Quote request received.</h3>
                    <p className="font-body text-[#242823]/80 mt-1">
                      Someone from Blandi Land will reply within a day. In the meantime you can also reach us at{" "}
                      <a className="underline" href="tel:+14379228301">(437) 922-8301</a> or{" "}
                      <a className="underline break-all" href="mailto:blandilandsscaping@gmail.com">blandilandsscaping@gmail.com</a>.
                    </p>
                    <button
                      type="button"
                      className="mt-4 tlb-link text-[#476932] border-b-2 border-[#476932] pb-0.5"
                      onClick={() => setSubmitted(false)}
                      data-testid="contact-submit-another"
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-8 space-y-5" data-testid="contact-form">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sub font-semibold text-sm text-[#242823] mb-2" htmlFor="name">Full name *</label>
                      <input id="name" name="name" type="text" required value={form.name} onChange={onChange}
                        className="w-full border border-[#E2E4DD] px-4 py-3 font-body focus:border-[#476932]"
                        data-testid="contact-name" />
                    </div>
                    <div>
                      <label className="block font-sub font-semibold text-sm text-[#242823] mb-2" htmlFor="email">Email *</label>
                      <input id="email" name="email" type="email" required value={form.email} onChange={onChange}
                        className="w-full border border-[#E2E4DD] px-4 py-3 font-body focus:border-[#476932]"
                        data-testid="contact-email" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sub font-semibold text-sm text-[#242823] mb-2" htmlFor="phone">Phone</label>
                      <input id="phone" name="phone" type="tel" value={form.phone} onChange={onChange}
                        className="w-full border border-[#E2E4DD] px-4 py-3 font-body focus:border-[#476932]"
                        data-testid="contact-phone" />
                    </div>
                    <div>
                      <label className="block font-sub font-semibold text-sm text-[#242823] mb-2" htmlFor="service">Service</label>
                      <select id="service" name="service" value={form.service} onChange={onChange}
                        className="w-full border border-[#E2E4DD] px-4 py-3 font-body bg-white focus:border-[#476932]"
                        data-testid="contact-service">
                        <option value="">Select a service…</option>
                        {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-sub font-semibold text-sm text-[#242823] mb-2" htmlFor="message">Tell us about the space *</label>
                    <textarea id="message" name="message" rows={5} required value={form.message} onChange={onChange}
                      className="w-full border border-[#E2E4DD] px-4 py-3 font-body focus:border-[#476932]"
                      data-testid="contact-message" />
                  </div>

                  <button type="submit" disabled={submitting} className="tlb-btn-primary disabled:opacity-60" data-testid="contact-submit">
                    {submitting ? "Sending…" : "Send request"}
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <aside className="lg:col-span-2 space-y-6">
            <div className="bg-[#1F2E16] text-white on-dark p-8" data-testid="contact-info">
              <h2 className="font-heading font-bold text-2xl">Contact info</h2>
              <ul className="mt-6 space-y-5 font-body text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                  <div>Etobicoke, Toronto, ON</div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                  <a href="tel:+14379228301" data-testid="contact-phone-link" className="hover:text-[#B3C97F]">(437) 922-8301</a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                  <a href="mailto:blandilandsscaping@gmail.com" data-testid="contact-email-link" className="hover:text-[#B3C97F] break-all">blandilandsscaping@gmail.com</a>
                </li>
                <li className="flex items-start gap-3">
                  <Instagram className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                  <a href="https://www.instagram.com/blandi_land" target="_blank" rel="me noopener" aria-label="Blandi Land on Instagram (@blandi_land)" className="hover:text-[#B3C97F]">@blandi_land</a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 mt-0.5 text-[#B3C97F]" />
                  <div>
                    <div className="font-sub font-semibold uppercase tracking-widest text-xs text-[#B3C97F] mb-1">
                      Response time <span className="placeholder-chip">verify</span>
                    </div>
                    We aim to reply the same or next business day.
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#E2E4DD] p-8" data-testid="service-area">
              <h2 className="font-heading font-bold text-xl text-[#242823]">Service area</h2>
              <p className="mt-3 font-body text-sm text-[#242823]/80 leading-relaxed">
                All over Etobicoke — The Kingsway, Sunnylea, Mimico, New Toronto, Long Branch, Alderwood,
                Humber Bay Shores, Markland Wood, Eatonville, Princess Gardens, Islington, Richview,
                Thistletown and Rexdale.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20 bg-[#FCFCFA]" data-testid="contact-map-section">
        <div className="tlb-container">
          <div className="border border-[#E2E4DD] overflow-hidden">
            <iframe
              title="Blandi Land service area — Etobicoke, Toronto"
              src="https://www.google.com/maps?q=Etobicoke%2C+Toronto%2C+Ontario&output=embed"
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
              data-testid="contact-map"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
