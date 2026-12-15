import { cacheLife } from "next/cache";
import { Catalog } from "@/components/site/Catalog";
import { Contact } from "@/components/site/Contact";
import { Events } from "@/components/site/Events";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Process } from "@/components/site/Process";
import { ServicesCarousel } from "@/components/site/ServicesCarousel";
import { Sets } from "@/components/site/Sets";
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
        <Events />
        <Process />
        <Contact whatsapp={settings.whatsapp} phones={[settings.whatsapp, settings.phone2]} />
      </main>
      <Footer settings={settings} year={year} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Master Sound",
            url: "https://mastersound.ge",
            telephone: settings.whatsapp ? `+${settings.whatsapp}` : undefined,
            address: { "@type": "PostalAddress", addressLocality: "Tbilisi", addressCountry: "GE" },
            areaServed: "GE",
          }),
        }}
      />
    </>
  );
}
