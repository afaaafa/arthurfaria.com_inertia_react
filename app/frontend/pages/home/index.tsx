import { ContactForm } from "@/components/ContactForm";
import { NavSidebar } from "@/components/NavSidebar";

import {
  ReelCard,
  ReelsProvider,
  ReelTemplateExperience,
  ReelOnlyVideoTemplate,
  ReelTemplateWelcome,
  ReelVideo,
  ReelOnlyTextTemplate,
} from "@/components/reels";
import { useState } from "react";

const REEL_COUNT = 18; // Starts in 0

const POOL_REEL_COUNT = 3; // Videos inside public/videos/brainrot

interface HomePageProps {
  video_paths: string[];
}

const CONTACT_INFO = {
  linkedin: "https://www.linkedin.com/in/arfaria/",
  github: "https://github.com/afaaafa",
};

const LANGUAGES = [
  { label: "Ruby", className: "rounded-full border-red-900 bg-red-500 text-white" },
  { label: "JavaScript", className: "rounded-full border-yellow-900 bg-yellow-300 text-black" },
  { label: "TypeScript", className: "rounded-full border-blue-900 bg-blue-500 text-white" },
];

const FRAMEWORKS = [
  { label: "Rails", className: "border-red-800 bg-red-100 text-red-800" },
  { label: "React", className: "border-cyan-800 bg-cyan-100 text-cyan-800" },
  { label: "Next.js", className: "border-black-800 bg-zinc-800 text-white" },
  { label: "Node.js", className: "border-green-800 bg-green-100 text-green-800" },
];

function pickPoolIndicesNoConsecutive(poolLength: number, count: number): number[] {
  if (poolLength <= 0 || count <= 0) return [];
  const indices: number[] = [];
  for (let i = 0; i < count; i++) {
    let idx: number;
    do {
      idx = Math.floor(Math.random() * poolLength);
    } while (i > 0 && idx === indices[i - 1] && poolLength > 1);
    indices.push(idx);
  }
  return indices;
}

export default function Index({ video_paths }: HomePageProps) {
  const [poolVideoIndices] = useState(() =>
    pickPoolIndicesNoConsecutive(video_paths.length, POOL_REEL_COUNT)
  );

  const videoForReel = (reelIndex: number) =>
    video_paths[poolVideoIndices[reelIndex - 1]];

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
              "Increased CTR by 60% on \"Contact Us\" button for a solar energy landing page",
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
          <ReelOnlyVideoTemplate
            title="POV: You are a software engineering student at PUC Minas"
            subtitle="B.Sc. Software Engineering, PUC Minas"
            videoContent={
              <ReelVideo
                reelIndex={4}
                src="/videos/reels/pov.mp4"
                className={videoClassName}
              />
            }
          >
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyTextTemplate
            reelIndex={5}
            title="And now, a set of random facts about me"
          >
            <p>I'm not that interesting</p>
          </ReelOnlyTextTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyVideoTemplate
            title="I used to have a mustache"
            subtitle="But my girlfriend made me shave it off"
            videoContent={
              <ReelVideo
                reelIndex={6}
                src="/videos/reels/mustache.mp4"
                className={videoClassName}
              />
            }
            
          >
          <p>Sad story...</p>
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyVideoTemplate
            subtitle="I used to make content on Instagram about Bug Bounty"
            videoContent={
              <ReelVideo
                reelIndex={7}
                src="/videos/reels/arthurxfaria.mp4"
                className={videoClassName}
              />
            }
          >
            <p>Then I stopped because I found out that I didn't like short-form content videos... look the irony here</p>
          </ReelOnlyVideoTemplate>
        </ReelCard>


        <ReelCard>
          <ReelOnlyVideoTemplate
            title="I have a frenchie named Samuel"
            subtitle="He's a good boy"
            videoContent={
              <ReelVideo
                reelIndex={8}
                src="/videos/reels/samuca.mp4"
                className={videoClassName}
              />
            }
          >
            <p>I also have a pincher called Geraldo and another pincher called Lili. She is 17 years old...</p>
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyVideoTemplate
            title="My favorites movies are Rocky 1 and 2"
            subtitle="I didn't like the third and fifth one"
            videoContent={
              <ReelVideo
                reelIndex={9}
                src="/videos/reels/rocky.mp4"
                className={videoClassName}
              />
            }
          >
           <p>This video is from Rocky 4 btw...</p>
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyTextTemplate
            reelIndex={10}
            title="Some good reels for you all"
          >
            <p>Selected after a brainrot session... hard work...</p>
          </ReelOnlyTextTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyVideoTemplate
            videoContent={
              <ReelVideo
                reelIndex={11}
                src="/videos/reels/boss-gpt.mp4"
                className={videoClassName}
              />
            }
          >
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyVideoTemplate
            videoContent={
              <ReelVideo
                reelIndex={12}
                src="/videos/reels/poema.mp4"
                className={videoClassName}
              />
            }
          >
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyVideoTemplate
            videoContent={
              <ReelVideo
                reelIndex={13}
                src="/videos/reels/spiderman.mp4"
                className={videoClassName}
              />
            }
          >
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyVideoTemplate
            videoContent={
              <ReelVideo
                reelIndex={14}
                src="/videos/reels/infinite-loop.mp4"
                className={videoClassName}
              />
            }
          >
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyVideoTemplate
            videoContent={
              <ReelVideo
                reelIndex={15}
                src="/videos/reels/unemployement.mp4"
                className={videoClassName}
              />
            }
          >
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyVideoTemplate
            videoContent={
              <ReelVideo
                reelIndex={16}
                src="/videos/reels/what-is-bro-doing.mp4"
                className={videoClassName}
              />
            }
          >
          </ReelOnlyVideoTemplate>
        </ReelCard>

        <ReelCard>
          <ReelOnlyTextTemplate
            reelIndex={17}
            title="This project was built with Inertia + Rails and it is open source"
          >
            <p>You can find the source code on <a href="https://github.com/afaaafa/arthurfaria.com" target="_blank" className="text-blue-500">GitHub</a></p>
          </ReelOnlyTextTemplate>
        </ReelCard>

        <ReelCard id="contact">
          <ContactForm />
        </ReelCard>
      </ReelsProvider>
    </div>
  );
}
