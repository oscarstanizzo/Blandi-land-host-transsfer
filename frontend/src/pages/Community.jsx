import React from "react";
import { Link } from "react-router-dom";
import { Trees, Users, Leaf, Heart, ArrowRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";

const PILLARS = [
  { icon: Trees, title: "Tree Planting Initiative", desc: "For every 10 new customers, we plant 1 tree in Etobicoke's parks, schoolyards or neighbourhood green spaces." },
  { icon: Users, title: "Community Involvement", desc: "We partner with local schools, community centres and the City of Etobicoke for clean-up days and green events." },
  { icon: Leaf, title: "Environmental Responsibility", desc: "Battery-powered tools, native plant recommendations and water-wise landscaping reduce environmental impact." },
  { icon: Heart, title: "Customer Benefit", desc: "Every customer becomes part of the program — your lawn directly contributes to greener neighbourhoods." },
];

export default function CommunityPage() {
  return (
    <div data-testid="community-page">
      <PageHero
        eyebrow="Leadership & Community"
        title="Greener Lawns. Greener Neighbourhoods."
        subtitle="The Green Communities Program is our promise to give back to the city that built us — one tree, one street, one season at a time."
        image="https://images.unsplash.com/photo-1625766924110-efbb2db1d1d0?w=1920&q=85"
        testid="community-hero"
      />

      {/* Program description */}
      <section className="tlb-section bg-white" data-testid="program-description">
        <div className="tlb-container grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHeader
              eyebrow="Green Communities Program"
              title="For every 10 new customers, we plant 1 tree."
              subtitle="It's our way of leading by example. When you choose The Lawn Barber, you're not just choosing a sharper lawn — you're investing in a stronger, cooler, more sustainable Etobicoke."
            />
            <div className="mt-8 bg-[#2E7D32] text-white p-8 border-l-8 border-black">
              <p className="font-heading font-bold text-2xl leading-snug">
                "Real leadership isn't talking about change. It's mowing toward it every single
                week."
              </p>
              <div className="mt-4 font-sub text-sm uppercase tracking-widest text-[#81C784]">
                The Lawn Barber Leadership Team
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1647664876984-611e1666dc83?w=1200&q=85"
              alt="Community landscaping"
              className="w-full h-[560px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-white border-l-8 border-[#2E7D32] p-6 max-w-xs shadow-lg hidden md:block">
              <div className="font-heading font-extrabold text-4xl text-[#2E7D32]">120+</div>
              <div className="font-sub text-sm text-black/80 mt-1">Trees planted across Etobicoke since launch.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="tlb-section bg-[#F6F8F5]" data-testid="pillars-section">
        <div className="tlb-container">
          <SectionHeader
            eyebrow="Four Pillars"
            title="How leadership shows up in our work."
            align="center"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className="tlb-card" data-testid={`pillar-${i}`}>
                  <div className="w-14 h-14 bg-[#2E7D32] text-white inline-flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-sub font-semibold text-lg text-black">{p.title}</h3>
                  <p className="mt-3 font-body text-sm text-black/70 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-[#2E7D32] text-white" data-testid="impact-stats">
        <div className="tlb-container py-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "120+", label: "Trees Planted" },
            { value: "12", label: "Community Partners" },
            { value: "850kg", label: "Yard Waste Composted" },
            { value: "100%", label: "Battery-Powered Goal" },
          ].map((s, i) => (
            <div key={i} data-testid={`impact-${i}`}>
              <div className="font-heading font-extrabold text-4xl md:text-5xl text-[#81C784]">{s.value}</div>
              <div className="font-sub text-xs md:text-sm uppercase tracking-widest mt-2 text-white/90">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="tlb-section bg-white" data-testid="community-cta">
        <div className="tlb-container text-center max-w-2xl mx-auto">
          <SectionHeader
            eyebrow="Join the Movement"
            title="Choose a sharper lawn. Plant a stronger Etobicoke."
            align="center"
          />
          <div className="mt-8 flex justify-center">
            <Link to="/contact" className="tlb-btn-primary" data-testid="community-cta-btn">
              Become a Customer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
