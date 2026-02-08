import "./globals.css";
import Navbar from "@/components/Navbar";
import FooterMarquee from "@/components/Footer";
import ClientWrapper from "@/components/ClientWrapper";

export const metadata = {
  title: "Riffat | Lumora",
  description: "Modern business promotion website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <Navbar />
        <ClientWrapper>{children}</ClientWrapper>
        <FooterMarquee />
      </body>
    </html>
  );
}
