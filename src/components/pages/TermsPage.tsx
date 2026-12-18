import React from "react";
import { FileText, ArrowLeft } from "lucide-react";
import { Category } from "../../types";

export const TermsPage = ({
  setActiveTab,
}: {
  setActiveTab: (tab: Category) => void;
}) => {
  return (
    <div className="max-w-3xl mx-auto pb-20 space-y-8">
      <button
        type="button"
        onClick={() => setActiveTab("Home")}
        className="inline-flex items-center gap-2 text-xs font-medium text-white/55 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft size={14} />
        <span>Back to Home</span>
      </button>

      <header className="space-y-3 border-b border-white/[0.08] pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-white/50">
          <FileText size={14} className="text-indigo-400" />
          <span>Legal · Effective December 2026</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-white/60 leading-relaxed">
          By accessing or using this portfolio, interactive demos, or any services offered by Abdulrahman Toor and INFNI-T, you agree to the terms outlined below.
        </p>
      </header>

      <div className="space-y-8 text-sm text-white/75 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            1. Intellectual Property
          </h2>
          <p>
            Unless explicitly marked as open-source (such as repositories published under MIT or Apache licenses on GitHub), all branding, visual assets, original code, case studies, and interface designs displayed on this site remain the intellectual property of Abdulrahman Toor and INFNI-T or their respective clients.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            2. Client Services &amp; Project Engagements
          </h2>
          <p>
            Listed starting prices, delivery timelines, and service roadmaps represent general estimates. Final project scopes, deliverables, milestones, payment schedules, and ownership rights are governed by a separate written agreement or statement of work agreed upon before project kickoff.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            3. Free Tools, Apps &amp; Resources
          </h2>
          <p>
            Experimental web apps, prompts, open-source utilities, and educational materials are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis without warranties of uninterrupted uptime or fitness for a particular commercial purpose.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            4. Acceptable Use
          </h2>
          <p>
            You agree not to attempt unauthorized access, automated scraping that degrades site availability, or redistribution of proprietary templates and client showcases as your own work.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            5. Updates &amp; Contact
          </h2>
          <p>
            These terms may be updated periodically to reflect new offerings or legal requirements. For inquiries regarding licensing, commercial partnerships, or these terms, contact{" "}
            <a
              href="mailto:abdulrahmant.official@gmail.com"
              className="text-white underline underline-offset-4 hover:text-white/80"
            >
              abdulrahmant.official@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};
