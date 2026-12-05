import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExploringSection } from "@/components/sections/ExploringSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/config/site";

export default function HomePage() {
  const sameAs = [SITE_CONFIG.links.github, SITE_CONFIG.links.linkedin].filter(
    (url): url is string => Boolean(url)
  );

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.positioning,
    jobTitle: SITE_CONFIG.headline,
    url: SITE_CONFIG.siteUrl,
    email: `mailto:${SITE_CONFIG.links.email}`,
    ...(sameAs.length > 0 ? { sameAs } : {}),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Daffodil International University",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "BD",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "Transfer Learning",
      "TensorFlow",
      "Python",
      "Laravel",
      "Next.js",
      "TypeScript",
      "Prompt Engineering",
      "Technical SEO",
      "Generative Engine Optimization",
      "Marketing Automation",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ExploringSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
