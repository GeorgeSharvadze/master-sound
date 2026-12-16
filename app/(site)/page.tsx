import { cacheLife } from "next/cache";
import { Catalog } from "@/components/site/Catalog";
import { Contact } from "@/components/site/Contact";
import { Faq, FAQ } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { How } from "@/components/site/How";
import { ServicesCarousel } from "@/components/site/ServicesCarousel";
import { Sets } from "@/components/site/Sets";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { getCatalog, getSets, getSettings } from "@/lib/data";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Home() {
  const [{ categories, equipment }, sets, settings, year] = await Promise.all([
    getCatalog(),
    getSets(),
    getSettings(),
    currentYear(),
  ]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesCarousel />
        <Sets sets={sets} />
        <Catalog categories={categories} equipment={equipment} />
        <How />
        <Faq />
        <Contact whatsapp={settings.whatsapp} phones={[settings.whatsapp, settings.phone2]} />
      </main>
      <Footer settings={settings} year={year} />
      <WhatsAppFab whatsapp={settings.whatsapp} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://mastersound.ge/#business",
              name: "Master Sound",
              description: "ხმა, განათება, სცენა, გადახურვა და LED ეკრანი ღონისძიებებისთვის. თბილისი.",
              url: "https://mastersound.ge",
              image: "https://mastersound.ge/opengraph-image",
              telephone: [settings.whatsapp, settings.phone2].filter(Boolean).map((p) => `+${p}`),
              address: { "@type": "PostalAddress", addressLocality: "Tbilisi", addressCountry: "GE" },
              areaServed: { "@type": "Country", name: "Georgia" },
              knowsAbout: ["ხმის აპარატურა", "განათება", "სცენა", "სცენის გადახურვა", "LED ეკრანი"],
              sameAs: [settings.instagram, settings.facebook, settings.tiktok].filter(Boolean),
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQ.map(([q, a]) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ]),
        }}
      />
    </>
  );
}
