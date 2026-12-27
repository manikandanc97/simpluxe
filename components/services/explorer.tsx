import { ActiveShowcase } from "@/components/services/active-showcase";
import { DeliverablesAudience } from "@/components/services/deliverables-audience";
import { TechStack } from "@/components/services/tech-stack";
import { WhatWeBuild } from "@/components/services/what-we-build";
import { type ServiceViewData } from "@/lib/data/services";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

interface ExplorerProps {
  service: ServiceViewData;
  showDetailLink?: boolean;
  description?: string;
  isHeroImage?: boolean;
}

export function Explorer({
  service,
  showDetailLink = false,
  description,
  isHeroImage,
}: ExplorerProps) {
  return (
    <>
      <Container className="py-12 md:py-16">
        <ActiveShowcase
          service={service}
          showDetailLink={showDetailLink}
          description={description}
          isHeroImage={isHeroImage}
        />
      </Container>

      <Section
        id="capabilities"
        className="relative z-10 border-y border-primary/25 bg-secondary"
      >
        <Container>
          <WhatWeBuild service={service} />
        </Container>
      </Section>

      <Section className="bg-background">
        <Container>
          <DeliverablesAudience service={service} />
        </Container>
      </Section>

      <Section
        id="tech-stack"
        className="relative z-10 overflow-hidden border-t border-border bg-white font-satoshi select-none"
      >
        <Container className="relative z-10">
          <TechStack service={service} />
        </Container>
      </Section>
    </>
  );
}
