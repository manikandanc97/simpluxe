import { Hero } from "@/components/services/hero";
import { Explorer } from "@/components/services/explorer";
import { ServicesHub } from "@/components/services/services-hub";
import { SERVICES_LIST } from "@/lib/data/services";

export function ServicesView() {
  const { icon, ...featuredService } = SERVICES_LIST[0];
  void icon;

  return (
    <>
      <Hero />
      <ServicesHub />
      <Explorer service={featuredService} showDetailLink />
    </>
  );
}
