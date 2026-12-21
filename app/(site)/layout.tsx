import Header from "@/components/Header";
import Footer from "@/components/Footer";
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (<><a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-white focus:p-3">Skip to main content</a><Header /><main id="main">{children}</main><Footer /></>);
}
