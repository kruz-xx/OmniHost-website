import type { Metadata, Viewport } from "next";
import { CursorProvider } from "@/context/CursorContext";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060608",
};

export const metadata: Metadata = {
  title: "OmniHost | Multi-Game Server Engine & Bare-Metal Orchestrator",
  description:
    "Autonomous game server hosting platform. Sub-5ms eBPF mesh tunneling, dynamic memory governor, atomic ZFS snapshots, and one-click deployment for Minecraft, Palworld, DayZ, Satisfactory and more.",
  keywords: [
    "game server host",
    "dedicated game server",
    "Minecraft server hosting",
    "Palworld dedicated server",
    "DayZ server manager",
    "Satisfactory server",
    "eBPF game proxy",
    "self hosted game server",
  ],
  authors: [{ name: "OmniHost Core Team" }],
  openGraph: {
    title: "OmniHost — Next-Gen Game Server Infrastructure",
    description:
      "Orchestrate high-performance dedicated game servers at bare-metal speed with zero-config mesh networking and dynamic memory governance.",
    type: "website",
    url: "https://omnihost.sh",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#060608] text-[#f4f4f7] antialiased selection:bg-[#bf5af2] selection:text-[#060608] min-h-screen flex flex-col justify-between">
        <CursorProvider>
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CursorProvider>
      </body>
    </html>
  );
}
