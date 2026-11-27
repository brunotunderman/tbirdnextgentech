import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Tbird NextGenTech | Innovatie die werkt",
    template: "%s | Tbird NextGenTech",
  },
  description:
    "Tbird NextGenTech ontwikkelt veilige, innovatieve en schaalbare applicaties met AI-ondersteunde softwareontwikkeling en value-based pricing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="footer-main">
            <div className="footer-brand">
              <Link aria-label="Tbird NextGenTech home" className="brand" href="/">
                <Image
                  alt=""
                  className="brand-logo"
                  height={300}
                  src="/tbird-nextgentech-logo-new.png"
                  width={833}
                />
              </Link>
              <p>
                Slimme software. Veilige fundamenten.
                <br />
                Klaar voor wat hierna komt.
              </p>
            </div>
            <div className="footer-column">
              <span className="footer-label">Ontdek</span>
              <Link href="/">Home</Link>
              <Link href="/about">Over ons</Link>
              <Link href="/aanpak">Onze aanpak</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className="footer-column">
              <span className="footer-label">Onze aanpak</span>
              <Link href="/#architectuur">Meerlaags ontworpen</Link>
              <Link href="/#voordelen">Gebouwd voor groei</Link>
              <Link href="/contact">Bespreek je idee</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Tbird NextGenTech BV</span>
            <span>Next Genereation Technology IT Innovation</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
