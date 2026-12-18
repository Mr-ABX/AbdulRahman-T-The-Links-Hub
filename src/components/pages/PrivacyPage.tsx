import React from "react";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Category } from "../../types";

export const PrivacyPage = ({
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
          <ShieldCheck size={14} className="text-emerald-400" />
          <span>Legal · Effective December 2026</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Privacy Policy
        </h1>
        <p className="text-sm text-white/60 leading-relaxed">
          This Privacy Policy explains how Abdulrahman Toor (&ldquo;AbdulRahman-T&rdquo;) and INFNI-T handle information when you visit this website or interact with linked tools and services.
        </p>
      </header>

      <div className="space-y-8 text-sm text-white/75 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            1. Information We Collect
          </h2>
          <p>
            This portfolio website does not require account registration and does not sell personal data. When you voluntarily reach out via email, WhatsApp, Calendly, or the embedded assistant, only the contact details and project information you choose to provide are used to respond to your inquiry.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            2. Local Browser Storage &amp; Preferences
          </h2>
          <p>
            Certain interface preferences—such as custom cursor visibility, smooth scrolling, navigation layout (horizontal or vertical), and visual shader settings—are stored locally in your browser via <code className="text-white/90">localStorage</code>. These preferences stay on your device and are never transmitted to third-party ad networks.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            3. Third-Party Links &amp; External Platforms
          </h2>
          <p>
            Pages such as the Link Tree, Flagships, and Connect contain links to external platforms including INFNI-T, XBuilds Launcher, Beehiiv, Calendly, GitHub, LinkedIn, Instagram, X (Twitter), and WhatsApp. Once you leave this domain, the privacy policies of those respective services apply.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            4. AI Assistant &amp; Interactive Demos
          </h2>
          <p>
            Messages submitted to the optional site assistant are processed strictly to answer questions about services, projects, and availability. Avoid submitting sensitive passwords, payment credentials, or confidential data inside demo chat inputs.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-semibold text-white tracking-tight">
            5. Contact &amp; Data Requests
          </h2>
          <p>
            If you have questions about this Privacy Policy or wish to request deletion of any inquiry correspondence, please contact{" "}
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
