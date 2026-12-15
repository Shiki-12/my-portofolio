import PortfolioApp from "@/components/PortfolioApp";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://fatargz.my.id/#website",
      url: "https://fatargz.my.id",
      name: "Fatar Gaza Portfolio",
      alternateName: "fatargz",
      description:
        "Fatar Gaza (Shiki-12) — Frontend Developer & DevOps portfolio themed around Hatsune Miku.",
    },
    {
      "@type": "Person",
      "@id": "https://fatargz.my.id/#person",
      name: "Fatar Gaza",
      alternateName: "Shiki-12",
      url: "https://fatargz.my.id",
      image: "https://fatargz.my.id/assets/img/about-photo.webp",
      email: "mailto:fatargaza21@gmail.com",
      jobTitle: "Frontend Developer & DevOps",
      affiliation: {
        "@type": "EducationalOrganization",
        name: "SMKN 1 Cibinong",
      },
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Docker",
        "Kubernetes",
        "Linux",
        "Nginx",
      ],
      sameAs: [
        "https://github.com/Shiki-12",
        "https://steamcommunity.com/id/Kurisu-21/",
        "https://www.instagram.com/tar_ajasih/",
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <PortfolioApp />
    </>
  );
}
