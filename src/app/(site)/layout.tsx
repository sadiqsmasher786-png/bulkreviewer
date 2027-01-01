import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { StickyQuoteBar } from "@/components/StickyQuoteBar";
import { ExitIntent } from "@/components/ExitIntent";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingContact />
      <StickyQuoteBar />
      <ExitIntent />
    </div>
  );
}