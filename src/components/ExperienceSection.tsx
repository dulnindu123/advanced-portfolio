"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Associate Software Support Engineer (IE)",
    company: "Spil Labs",
    period: "Dec 1, 2026 - Present",
    badge: "Current",
    details:
      "Promoted to Associate Software Support Engineer (IE) following a 6-month internship, supporting software systems, troubleshooting issues, and collaborating with engineering teams.",
  },
  {
    role: "Intern Software Support Engineer (IE)",
    company: "Spil Labs",
    period: "Jun 24, 2026 - Nov 30, 2026",
    badge: "Internship",
    details:
      "Completed a 6-month industrial internship as an Intern Software Support Engineer (IE), gaining hands-on experience in production software support, issue resolution, and system operations.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Work <span className="text-accent">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-purple-600 rounded-full"></div>
        </motion.div>

        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
            <Briefcase className="text-accent" /> Career Timeline
          </h3>
          <div className="space-y-6">
            {experiences.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-0 before:w-0.5 before:bg-card-border"
              >
                <div className="absolute left-[-4.5px] top-2 w-3 h-3 bg-accent rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                <div className="glass p-6 rounded-2xl border border-card-border/60 hover:border-accent/40 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="text-lg font-bold text-primary">{item.role}</h4>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 bg-purple-500/15 text-purple-400 border border-purple-500/30 rounded-full">
                        {item.badge}
                      </span>
                    </div>
                    <span className="text-xs font-mono px-3 py-1 bg-accent/10 text-accent rounded-full whitespace-nowrap self-start md:self-auto">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-accent mb-3 font-medium">{item.company}</p>
                  <p className="text-secondary text-sm leading-relaxed">{item.details}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
