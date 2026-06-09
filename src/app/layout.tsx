import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'HealthTracker - Achieve Your Wellness Goals',
  description: 'Effortlessly track your fitness, nutrition, and well-being. Start your journey to a healthier lifestyle with our intuitive platform.',
  openGraph: {
    "title": "HealthTracker - Your Personal Wellness Companion",
    "description": "Track, analyze, and improve your health with a comprehensive platform for fitness, nutrition, and sleep.",
    "url": "https://www.healthtracker.com",
    "siteName": "HealthTracker",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/doctor-provides-cancer-screening-guidance-patient-office_482257-126373.jpg",
        "alt": "HealthTracker dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "HealthTracker - Achieve Your Wellness Goals",
    "description": "Track, analyze, and improve your health with a comprehensive platform for fitness, nutrition, and sleep.",
    "images": [
      "http://img.b2bpic.net/free-photo/doctor-provides-cancer-screening-guidance-patient-office_482257-126373.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
