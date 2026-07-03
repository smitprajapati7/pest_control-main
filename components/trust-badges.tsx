"use client";

import { ShieldCheck, Award, Clock, BadgeCheck, Headphones } from "lucide-react";

const badges = [
  { icon: ShieldCheck, text: "Certified Technicians" },
  { icon: Award, text: "Government Approved Chemicals" },
  { icon: Clock, text: "Same Day Service" },
  { icon: BadgeCheck, text: "Warranty Available" },
  { icon: Headphones, text: "24x7 Support" },
];

export function TrustBadges() {
  return (
    <section className="bg-white py-8 border-b">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-brand-green-100 text-brand-green-600">
                <badge.icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-secondary">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustBadgesCompact() {
  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-8">
      {badges.map((badge, index) => (
        <div
          key={index}
          className="flex items-center gap-2 text-sm"
        >
          <badge.icon className="w-5 h-5 text-brand-green-600" />
          <span className="text-white font-medium">{badge.text}</span>
        </div>
      ))}
    </div>
  );
}
