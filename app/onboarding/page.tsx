import { OnboardingFlow } from "@/components/sections/onboarding-flow";
import { Reveal } from "@/components/reveal";
import { Badge, SectionHeading } from "@/components/ui";
import { platforms, zones } from "@/lib/mock/data";

export default function OnboardingPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-10 md:py-14">
      <Reveal className="space-y-6">
        <Badge>Worker onboarding</Badge>
        <SectionHeading
          eyebrow="Step 1"
          title="Quote a worker in under 30 seconds"
          description="Select the delivery platform, operating zone, weekly income, and active hours. PulseCover returns a weekly premium, risk score, payout cap, and AI explanation instantly."
        />
      </Reveal>

      <OnboardingFlow zones={zones} platforms={platforms} />
    </div>
  );
}
