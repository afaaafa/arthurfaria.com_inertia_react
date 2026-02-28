import { ContactForm } from "@/components/ContactForm";
import { NavSidebar } from "@/components/NavSidebar";

import {
  ReelCard,
  ReelsProvider,
  ReelTemplateExperience,
  ReelTemplateLayout,
  ReelTemplateWelcome,
  ReelVideo,
} from "@/components/reels";
import { useState } from "react";

const REEL_COUNT = 5;

const VIDEO_PATHS = [
  "/videos/gta-01.mp4",
  "/videos/minecraft-01.mp4",
  "/videos/subway-surfers-01.mp4",
  "/videos/roblox-01.mp4",
  "/videos/satisfying-01.mp4",
  "/videos/satisfying-02.mp4",
  "/videos/barber-01.mp4"
];

const CONTACT_INFO = {
  linkedin: "https://www.linkedin.com/in/arfaria/",
  github: "https://github.com/afaaafa",
};

const LANGUAGES  = [
  { label: "Ruby", className: "rounded-full border-red-900 bg-red-500 text-white" },
  { label: "JavaScript", className: "rounded-full border-yellow-900 bg-yellow-300 text-black" },
  { label: "TypeScript", className: "rounded-full border-blue-900 bg-blue-500 text-white" },
];

const FRAMEWORKS = [
  { label: "Rails", className: "border-red-800 bg-red-100 text-red-800" },
  { label: "React", className: "border-cyan-800 bg-cyan-100 text-cyan-800" },
  { label: "Next.js", className: "border-black-800 bg-zinc-800 text-white" },
  { label: "Node.js", className: "border-green-800 bg-green-100 text-green-800" }
];

export default function Index() {
  const [reelVideoIndices] = useState(() =>
    Array.from({ length: REEL_COUNT }, () =>
      Math.floor(Math.random() * VIDEO_PATHS.length)
    )
  );

  const videoForReel = (reelIndex: number) =>
    VIDEO_PATHS[reelVideoIndices[reelIndex]];

  const videoClassName = "h-full w-full rounded-b-2xl object-cover";

  return (
    <div className="flex h-screen flex-col overflow-hidden py-4">
      <NavSidebar />
      <ReelsProvider reelCount={REEL_COUNT}>
        <ReelCard>
          <ReelTemplateWelcome
            reelIndex={0}
            name="Arthur Faria"
            avatarUrl="/profile.jpg"
            email="af.arthurfaria@gmail.com"
            location="Belo Horizonte, Brazil 🇧🇷"
            bio="Software Engineer with 3+ years of experience building products. I bridge the gap between technical excellence and business growth."
            linkedinUrl={CONTACT_INFO.linkedin}
            githubUrl={CONTACT_INFO.github}
            languages={LANGUAGES}
            frameworks={FRAMEWORKS}
          />
        </ReelCard>

        <ReelCard>
          <ReelTemplateExperience
            reelIndex={1}
            roleTitle="software engineer at"
            company="FIT Energia (Santander Group)"
            period="Mar 2025 – Present"
            tag="Ruby on Rails"
            tagColor="bg-red-600"
            achievements={[
              "Promoted 3x in a single year",
              "Identified and patched a critical IDOR vulnerability, preventing unauthorized modification of user financial data",
              "Increased user acquisition by 30% during a key campaign by designing and implementing a backend reward-referral system",
              "Reduced RAM usage by 70% on Sidekiq background jobs through concurrency and rate-limiting controls",
              "Reduced controller and model complexity using Ruby POROs; delivered talks on OOP and Sidekiq Enterprise",
            ]}
            lowerContent={
              <ReelVideo
                reelIndex={1}
                src={videoForReel(1)}
                className={videoClassName}
              />
            }
          />
        </ReelCard>

        <ReelCard>
          <ReelTemplateExperience
            reelIndex={2}
            roleTitle="software engineer at"
            company="Freelancing"
            period="Jul 2024 – Mar 2025"
            tag="Contract"
            tagColor="bg-yellow-600"
            achievements={[
              "Developed a real estate management platform using Next.js, enabling centralized cataloging and automated price updates for brokers and sales teams",
              "Implemented automated property synchronization via third-party APIs, reducing manual updates and operational overhead",
              "Increased CTR by 60% on “Contact Us” button for a solar energy landing page",
            ]}
            lowerContent={
              <ReelVideo
                reelIndex={2}
                src={videoForReel(2)}
                className={videoClassName}
              />
            }
          />
        </ReelCard>

        <ReelCard>
          <ReelTemplateExperience
            reelIndex={3}
            roleTitle="software engineer at"
            company="Pingback"
            period="Jul 2024 – Mar 2025"
            tag="Node.js"
            tagColor="bg-green-600"
            achievements={[
              "Developed an AI-driven analytics engine using OpenAI APIs that transformed raw newsletter metrics into actionable insights, reducing manual reporting time for creators",
              "Developed a lead-generation landing page with gated content delivery, automatically unlocking digital rewards after sign-up to drive newsletter growth",
            ]}
            lowerContent={
              <ReelVideo
                reelIndex={3}
                src={videoForReel(3)}
                className={videoClassName}
              />
            }
          />
        </ReelCard>

        <ReelCard>
          <ReelTemplateLayout
            upperContent={
              <div className="flex h-full flex-col justify-center px-6">
                <h2 className="text-xl font-bold">Education & beyond</h2>
                <div className="mt-4 border-t border-neutral-600" aria-hidden />
                <p className="mt-4 text-sm leading-relaxed opacity-95">
                  B.Sc. Software Engineering, PUC Minas · 2022 – 2027
                </p>
                <p className="mt-4 text-sm leading-relaxed opacity-95">
                  Interested in cybersecurity; found SSRF on LATAM and multiple IDORs on a white-label payment gateway. Licensed radio ham operator.
                </p>
              </div>
            }
            lowerContent={
              <ReelVideo
                reelIndex={4}
                src={videoForReel(4)}
                className={videoClassName}
              />
            }
          />
        </ReelCard>

        <ReelCard id="contact">
          <ContactForm />
        </ReelCard>
      </ReelsProvider>
    </div>
  );
}
