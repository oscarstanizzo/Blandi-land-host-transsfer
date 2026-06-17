import React from "react";
import { Link } from "react-router-dom";
import {
  Scissors,
  Trees,
  Sparkles,
  Calendar,
  Building2,
  Snowflake,
  ArrowRight,
  Check,
} from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";

const SERVICES = [
  {
    icon: Scissors,
    title: "Lawn Mowing",
    image: "https://images.unsplash.com/photo-1458245201577-fc8a130b8829?w=900&q=85",
    desc: "Weekly or bi-weekly mowing with sharp, even cuts. We trim, edge and blow off hard surfaces every visit.",
    bullets: ["Custom mowing heights", "Edge & trim included", "Clean-up after every cut"],
  },
  {
    icon: Trees,
    title: "Landscaping",
    image: "https://images.unsplash.com/photo-1655758267329-03260e74a860?w=900&q=85",
    desc: "Garden bed design, planting, mulching, sod installation and full backyard transformations.",
    bullets: ["Design consultation", "Plant & tree installation", "Mulch & soil refresh"],
  },
  {
    icon: Sparkles,
    title: "Yard Clean-Up",
    image: "https://images.unsplash.com/photo-1771749372380-ac5248a2d183?w=900&q=85",
    desc: "Spring and fall clean-ups, leaf removal, debris haul-away and pristine outdoor reset.",
    bullets: ["Leaf removal", "Debris haul-away", "Power blowing"],
  },
  {
    icon: Calendar,
    title: "Seasonal Maintenance",
    image: "https://images.unsplash.com/photo-1647664876984-611e1666dc83?w=900&q=85",
    desc: "Year-round care programs: aeration, overseeding, fertilization and tune-ups every season.",
    bullets: ["Aeration & overseeding", "Fertilization", "Spring openings / fall closings"],
  },
  {
    icon: Building2,
    title: "Commercial Property Maintenance",
    image: "https://images.unsplash.com/photo-1625766924110-efbb2db1d1d0?w=900&q=85",
    desc: "Reliable contracted care for offices, retail, multi-unit residential and HOA properties.",
    bullets: ["Custom contracts", "Insured crews", "Detailed service reporting"],
  },
  {
    icon: Snowflake,
    title: "Snow Removal",
    image: "https://images.unsplash.com/photo-1772283626611-baf3e8d49ed4?w=900&q=85",
    desc: "Coming soon — winter property care for driveways, walkways and commercial lots across Etobicoke.",
    bullets: ["Future service", "Driveway & walkway", "Salt & de-icing"],
    comingSoon: true,
  },
];

export default function ServicesPage() {
  return (
    <div data-testid="services-page">
      <PageHero
        eyebrow="Our Services"
        title="Lawn care, sharpened to a fine edge."
        subtitle="From a clean weekly cut to a full landscape redesign, every service is delivered with the same precision that defines our name."
        image="https://images.unsplash.com/photo-1592595896616-c37162298647?crop=entropy&cs=srgb&fm=jpg&q=85&w=1920"
        testid="services-hero"
      />

      <section className="tlb-section bg-white" data-testid="services-grid-section">
        <div className="tlb-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <article
                  key={i}
                  className="bg-white border border-[#E5E7EB] flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#81C784]"
                  data-testid={`service-detail-${i}`}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 w-12 h-12 bg-[#2E7D32] text-white inline-flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    {s.comingSoon && (
                      <div className="absolute top-4 right-4 bg-black text-[#81C784] font-sub text-[10px] uppercase tracking-widest px-3 py-1.5">
                        Coming Soon
                      </div>
                    )}
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="font-sub font-semibold text-xl text-black">{s.title}</h3>
                    <p className="mt-3 font-body text-sm text-black/70 leading-relaxed">{s.desc}</p>
                    <ul className="mt-5 space-y-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-sm font-body text-black/85">
                          <Check className="w-4 h-4 text-[#2E7D32]" /> {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <Link
                        to="/contact"
                        className="tlb-link text-[#2E7D32] inline-flex items-center gap-2 border-b-2 border-[#2E7D32] pb-1"
                        data-testid={`service-quote-${i}`}
                      >
                        Get a Quote <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="tlb-section bg-[#F6F8F5]" data-testid="process-section">
        <div className="tlb-container">
          <SectionHeader
            eyebrow="Our Process"
            title="A clean four-step cut."
            align="center"
          />
          <div className="grid md:grid-cols-4 gap-6 mt-14">
            {[
              { step: "01", title: "Request Quote", desc: "Tell us about your property and goals." },
              { step: "02", title: "Site Walk-Through", desc: "We assess and recommend the right plan." },
              { step: "03", title: "Sharp Service", desc: "Our crew delivers consistent, quality work." },
              { step: "04", title: "Lasting Results", desc: "Healthy, beautiful lawns — every visit." },
            ].map((p, i) => (
              <div key={i} className="bg-white border border-[#E5E7EB] p-8" data-testid={`process-step-${i}`}>
                <div className="font-heading font-extrabold text-5xl text-[#81C784] leading-none">
                  {p.step}
                </div>
                <h3 className="mt-4 font-sub font-semibold text-lg text-black">{p.title}</h3>
                <p className="mt-2 font-body text-sm text-black/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
