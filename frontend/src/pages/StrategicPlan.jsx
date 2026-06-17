import React from "react";
import { TrendingUp, AlertTriangle, Target, ShieldAlert, Trophy, Megaphone, Wrench, Users, BarChart3 } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";

const SWOT = [
  {
    title: "Strengths",
    icon: Trophy,
    bg: "#2E7D32",
    fg: "white",
    items: [
      "Strong local Etobicoke brand identity and recall",
      "Skilled, trained and uniformed crews",
      "Commitment to sustainability and community",
      "Reliable scheduling and consistent service quality",
    ],
  },
  {
    title: "Weaknesses",
    icon: AlertTriangle,
    bg: "white",
    fg: "black",
    border: true,
    items: [
      "Limited geographic coverage beyond Etobicoke",
      "Seasonal revenue fluctuations (summer-heavy)",
      "Small marketing budget vs. national chains",
      "Snow removal service not yet launched",
    ],
  },
  {
    title: "Opportunities",
    icon: TrendingUp,
    bg: "#81C784",
    fg: "black",
    items: [
      "Expand to neighbouring cities (Burlington, Stoney Creek)",
      "Launch year-round services (snow, lighting, irrigation)",
      "Grow commercial contract portfolio",
      "Build a digital booking and customer portal",
    ],
  },
  {
    title: "Threats",
    icon: ShieldAlert,
    bg: "black",
    fg: "white",
    items: [
      "Competition from national lawn care chains",
      "Rising fuel, fertilizer and equipment costs",
      "Weather and climate disruption to schedules",
      "Tight labour market for skilled crew members",
    ],
  },
];

const OBJECTIVES = [
  { icon: Users, title: "Increase Customer Acquisition", desc: "Grow new residential customer sign-ups by 30% year-over-year through targeted local marketing." },
  { icon: Wrench, title: "Expand Service Offerings", desc: "Launch snow removal in winter and irrigation services to extend revenue across all four seasons." },
  { icon: Megaphone, title: "Strengthen Brand Awareness", desc: "Become Etobicoke's #1 recalled lawn care brand through community partnerships and digital marketing." },
];

const PROJECTS = [
  { title: "Social Media Marketing Campaign", desc: "Quarterly Instagram, TikTok and Facebook campaigns showcasing transformations and the Green Communities Program." },
  { title: "Equipment Investment", desc: "Purchase two additional commercial mowers and a dedicated landscape installation trailer to expand crew capacity." },
  { title: "Community Partnerships", desc: "Formal partnerships with the City of Etobicoke, local schools and three community garden organizations." },
];

const KPIS = [
  { icon: Users, label: "Customer Growth Rate", value: "+30% YoY" },
  { icon: BarChart3, label: "Annual Revenue", value: "+40% in 5 yrs" },
  { icon: Trophy, label: "Customer Satisfaction", value: "≥ 90%" },
  { icon: Target, label: "Customer Retention", value: "≥ 85%" },
];

export default function StrategicPlanPage() {
  return (
    <div data-testid="strategic-plan-page">
      <PageHero
        eyebrow="Strategic Plan"
        title="A five-year roadmap to Etobicoke's #1 lawn brand."
        subtitle="Built on a clear mission, an ambitious SMART goal, and four KPIs that keep us accountable to customers and community."
        image="https://images.unsplash.com/photo-1655758267329-03260e74a860?w=1920&q=85"
        testid="strategic-hero"
      />

      {/* Mission & Vision */}
      <section className="tlb-section bg-white" data-testid="strategic-mission-vision">
        <div className="tlb-container grid md:grid-cols-2 gap-6">
          <div className="border-l-8 border-[#2E7D32] bg-[#F6F8F5] p-10" data-testid="sp-mission">
            <div className="tlb-eyebrow mb-3">Mission</div>
            <p className="font-heading font-bold text-xl md:text-2xl text-black leading-snug">
              To help Etobicoke customers maintain beautiful, healthy, well-kept outdoor spaces through reliable service, skilled employees and environmentally responsible practices.
            </p>
          </div>
          <div className="border-l-8 border-black bg-[#F6F8F5] p-10" data-testid="sp-vision">
            <div className="tlb-eyebrow mb-3">Vision</div>
            <p className="font-heading font-bold text-xl md:text-2xl text-black leading-snug">
              To become the most respected and recognizable lawn care and landscaping company in the Etobicoke area through excellence, growth, and sustainable practices.
            </p>
          </div>
        </div>
      </section>

      {/* SWOT */}
      <section className="tlb-section bg-[#F6F8F5]" data-testid="swot-section">
        <div className="tlb-container">
          <SectionHeader eyebrow="SWOT Analysis" title="Where we stand. Where we're going." align="center" />
          <div className="grid md:grid-cols-2 gap-6 mt-14">
            {SWOT.map((s, i) => {
              const Icon = s.icon;
              const styles = {
                backgroundColor: s.bg,
                color: s.fg,
                border: s.border ? "1px solid #E5E7EB" : "none",
              };
              return (
                <div key={i} className="p-8 md:p-10" style={styles} data-testid={`swot-${s.title.toLowerCase()}`}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 inline-flex items-center justify-center" style={{ backgroundColor: s.fg === "white" ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.08)" }}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading font-bold text-2xl">{s.title}</h3>
                  </div>
                  <ul className="space-y-2 font-body text-sm leading-relaxed">
                    {s.items.map((it) => (
                      <li key={it} className="flex gap-2 before:content-['—'] before:opacity-50">
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SMART Goal */}
      <section className="tlb-section bg-white" data-testid="smart-goal-section">
        <div className="tlb-container">
          <SectionHeader eyebrow="SMART Goal" title="Our 5-year commitment." />
          <div className="mt-10 bg-[#2E7D32] text-white p-10 md:p-14 border-l-8 border-black" data-testid="smart-goal-card">
            <p className="font-heading font-bold text-2xl md:text-4xl leading-tight">
              Within five years, The Lawn Barber will <span className="text-[#81C784]">double its customer base</span>, expand services throughout Etobicoke, <span className="text-[#81C784]">increase annual revenue by 40%</span>, and maintain a customer satisfaction rating of <span className="text-[#81C784]">at least 90%</span>.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-10 pt-10 border-t border-white/20">
              {[
                { l: "Specific", v: "Double customers, expand services" },
                { l: "Measurable", v: "+40% revenue, 90% CSAT" },
                { l: "Achievable", v: "Backed by SWOT-driven plan" },
                { l: "Relevant", v: "Aligned to mission & vision" },
                { l: "Time-Bound", v: "5-year horizon" },
              ].map((s, i) => (
                <div key={i} className="text-center" data-testid={`smart-${s.l.toLowerCase()}`}>
                  <div className="font-heading font-extrabold text-3xl text-[#81C784]">{s.l[0]}</div>
                  <div className="font-sub text-xs uppercase tracking-widest mt-1">{s.l}</div>
                  <div className="font-body text-xs mt-2 text-white/80">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="tlb-section bg-[#F6F8F5]" data-testid="objectives-section">
        <div className="tlb-container">
          <SectionHeader eyebrow="Objectives" title="Three measurable pillars supporting the SMART goal." align="center" />
          <div className="grid md:grid-cols-3 gap-6 mt-14">
            {OBJECTIVES.map((o, i) => {
              const Icon = o.icon;
              return (
                <div key={i} className="tlb-card" data-testid={`objective-${i}`}>
                  <div className="w-14 h-14 bg-[#2E7D32] text-white inline-flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-sub font-semibold text-xl text-black">{o.title}</h3>
                  <p className="mt-3 font-body text-sm text-black/70 leading-relaxed">{o.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="tlb-section bg-white" data-testid="projects-section">
        <div className="tlb-container">
          <SectionHeader eyebrow="Projects" title="Concrete actions, executed this year." />
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {PROJECTS.map((p, i) => (
              <div key={i} className="border-l-4 border-[#2E7D32] bg-[#F6F8F5] p-8" data-testid={`project-${i}`}>
                <div className="font-heading font-extrabold text-3xl text-[#81C784]">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-3 font-sub font-semibold text-lg text-black">{p.title}</h3>
                <p className="mt-2 font-body text-sm text-black/75 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KPIs */}
      <section className="bg-black text-white" data-testid="kpis-section">
        <div className="tlb-container py-20">
          <SectionHeader eyebrow="Key Performance Indicators" title="How we measure success." align="center" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">
            {KPIS.map((k, i) => {
              const Icon = k.icon;
              return (
                <div key={i} className="border border-white/15 p-8 text-center hover:border-[#81C784] transition" data-testid={`kpi-${i}`}>
                  <Icon className="w-8 h-8 text-[#81C784] mx-auto" />
                  <div className="mt-4 font-heading font-extrabold text-2xl md:text-3xl text-white">{k.value}</div>
                  <div className="mt-2 font-sub text-xs uppercase tracking-widest text-white/70">{k.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
