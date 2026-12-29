import type { Metadata, Viewport } from "next";
import { Michroma, Noto_Sans_Georgian } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  variable: "--font-noto",
  display: "swap",
});
const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-michroma",
  display: "swap",
});

const DESCRIPTION =
  "Master Sound — ხმა, განათება, სცენა, გადახურვა და LED ეკრანი ღონისძიებებისთვის. მიტანა, მონტაჟი და ინჟინერი ადგილზე. თბილისი.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mastersound.ge"),
  title: {
    default: "Master Sound — ხმა, განათება, სცენა | თბილისი",
    template: "%s · Master Sound",
  },
  description: DESCRIPTION,
  applicationName: "Master Sound",
  alternates: { canonical: "/" },
  // Google Search Console ownership. Removing this tag un-verifies the property.
  verification: { google: "XRua9cQOFbLVuUeelM8tIe-5U1X7DpPcw62snlPIsX4" },
  openGraph: {
    type: "website",
    url: "https://mastersound.ge",
    siteName: "Master Sound",
    title: "Master Sound — ხმა, განათება, სცენა",
    description: DESCRIPTION,
    locale: "ka_GE",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0E0E0E",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ka" className={`${noto.variable} ${michroma.variable}`}>
      <body>{children}</body>
    </html>
  );
}
