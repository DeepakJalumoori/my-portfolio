import { HatchDivider } from "@/components/layout/HatchDivider";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillMatrix } from "@/components/sections/SkillMatrix";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { ContactBand } from "@/components/sections/ContactBand";

export function HomePage() {
  return (
    <>
      <HeroSection />

      <HatchDivider />
      <SkillMatrix />

      <HatchDivider />
      <SelectedWork />

      <HatchDivider />
      <CredentialsSection />

      <HatchDivider />
      <ContactBand />
    </>
  );
}
