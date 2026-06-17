import React, { useState } from "react";
import axios from "axios";
import { Toaster, toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { PageHero } from "../components/PageHero";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SERVICE_OPTIONS = [
  "Lawn Mowing",
  "Landscaping",
  "Yard Clean-Up",
  "Seasonal Maintenance",
  "Commercial Property Maintenance",
  "Snow Removal (future)",
  "Other / Not Sure",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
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
      toast.success("Thanks! We'll reach out within 24 hours.");
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="contact-page">
      <Toaster position="top-right" richColors />
      <PageHero
        eyebrow="Contact"
        title="Request your free quote."
        subtitle="Tell us about your property and we'll get back to you within 24 hours with a no-obligation estimate."
        image="https://images.unsplash.com/photo-1647664876984-611e1666dc83?w=1920&q=85"
        testid="contact-hero"
      />

      <section className="tlb-section bg-white" data-testid="contact-section">
        <div className="tlb-container grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="border border-[#E5E7EB] p-8 md:p-10 bg-white">
              <h2 className="font-heading font-bold text-3xl text-black">Get a Free Quote</h2>
              <p className="mt-3 font-body text-black/70">
                Fill out the form and our team will be in touch shortly.
              </p>

              {submitted ? (
                <div className="mt-8 bg-[#F6F8F5] border-l-8 border-[#2E7D32] p-6 flex items-start gap-4" data-testid="contact-success">
                  <CheckCircle2 className="w-8 h-8 text-[#2E7D32] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading font-bold text-xl text-black">Quote request received!</h3>
                    <p className="font-body text-black/75 mt-1">
                      Thanks for reaching out — a member of The Lawn Barber team will get back to you within 24 hours.
                    </p>
                    <button
                      type="button"
                      className="mt-4 tlb-link text-[#2E7D32] border-b-2 border-[#2E7D32] pb-0.5"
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
                      <label className="block font-sub font-semibold text-sm text-black mb-2" htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={onChange}
                        className="w-full border border-[#E5E7EB] px-4 py-3 font-body focus:outline-none focus:border-[#2E7D32]"
                        data-testid="contact-name"
                      />
                    </div>
                    <div>
                      <label className="block font-sub font-semibold text-sm text-black mb-2" htmlFor="email">Email *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={onChange}
                        className="w-full border border-[#E5E7EB] px-4 py-3 font-body focus:outline-none focus:border-[#2E7D32]"
                        data-testid="contact-email"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sub font-semibold text-sm text-black mb-2" htmlFor="phone">Phone</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={onChange}
                        className="w-full border border-[#E5E7EB] px-4 py-3 font-body focus:outline-none focus:border-[#2E7D32]"
                        data-testid="contact-phone"
                      />
                    </div>
                    <div>
                      <label className="block font-sub font-semibold text-sm text-black mb-2" htmlFor="service">Service Requested</label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={onChange}
                        className="w-full border border-[#E5E7EB] px-4 py-3 font-body bg-white focus:outline-none focus:border-[#2E7D32]"
                        data-testid="contact-service"
                      >
                        <option value="">Select a service…</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-sub font-semibold text-sm text-black mb-2" htmlFor="message">Tell us about your property *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={onChange}
                      className="w-full border border-[#E5E7EB] px-4 py-3 font-body focus:outline-none focus:border-[#2E7D32]"
                      data-testid="contact-message"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="tlb-btn-primary disabled:opacity-60"
                    data-testid="contact-submit"
                  >
                    {submitting ? "Sending…" : "Send Request"}
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Info */}
          <aside className="lg:col-span-2 space-y-6">
            <div className="bg-[#2E7D32] text-white p-8" data-testid="contact-info">
              <h3 className="font-heading font-bold text-2xl">Contact Info</h3>
              <ul className="mt-6 space-y-5 font-body text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 text-[#81C784]" />
                  <div>
                    520 The Queensway<br />
                    Etobicoke, ON M8V 1J7
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-0.5 text-[#81C784]" />
                  <a href="tel:4165550184" data-testid="contact-phone-link">(416) 555-0184</a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 mt-0.5 text-[#81C784]" />
                  <a href="mailto:hello@thelawnbarber.ca" data-testid="contact-email-link">hello@thelawnbarber.ca</a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 mt-0.5 text-[#81C784]" />
                  <div>
                    <div className="font-sub font-semibold uppercase tracking-widest text-xs text-[#81C784] mb-1">Business Hours</div>
                    Mon – Fri: 7:00 AM – 7:00 PM<br />
                    Sat: 8:00 AM – 5:00 PM<br />
                    Sun: Closed
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#E5E7EB] p-8" data-testid="service-area">
              <h3 className="font-heading font-bold text-xl text-black">Service Area</h3>
              <p className="mt-3 font-body text-sm text-black/75 leading-relaxed">
                Proudly serving Etobicoke and the surrounding West Toronto region — including
                Mimico, Long Branch, New Toronto, Islington-City Centre, Rexdale, The Kingsway and Humber Bay.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20 bg-white" data-testid="contact-map-section">
        <div className="tlb-container">
          <div className="border border-[#E5E7EB] overflow-hidden">
            <iframe
              title="The Lawn Barber - Etobicoke, Ontario location"
              src="https://www.google.com/maps?q=Etobicoke%2C+Ontario%2C+Canada&output=embed"
              width="100%"
              height="480"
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
