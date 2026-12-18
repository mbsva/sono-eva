import { clientPortal } from "@/lib/client-portal";
import { AudienceCard } from "./audience-card";

export function AudienceSections() {
  return (
    <div className="bg-[#f6f8fc] px-5 pb-8 sm:px-8 sm:pb-10 lg:px-10 lg:pb-12">
      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
        <AudienceCard
          id="for-artists"
          eyebrow="For artists"
          headline={["Independent music.", "Global opportunities."]}
          description="Keep control of your music. We handle the distribution, so you can focus on making more of it."
          cta={{ label: "Start Distributing", href: clientPortal.signup }}
          image="/artwork/eva-for-artists.png"
          variant="primary"
        />

        <AudienceCard
          id="for-labels"
          eyebrow="For labels"
          headline={["Built for labels", "of tomorrow."]}
          description="Release music for your whole roster and keep your catalog organized in one place."
          cta={{ label: "Explore Plans", href: "/#pricing-heading" }}
          image="/artwork/eva-for-labels.png"
          variant="secondary"
        />
      </div>
    </div>
  );
}
