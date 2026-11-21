import type { Metadata } from "next";
import { Hanken_Grotesk, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pipesify — Lead Management & Sales Pipeline CRM",
    template: "%s | Pipesify CRM",
  },
  description:
    "Turn leads into lasting relationships. A modern, high-velocity CRM for tracking contacts, closing deals, and accelerating revenue.",
  applicationName: "Pipesify",
  authors: [{ name: "Pipesify" }],
  keywords: [
    "CRM",
    "Pipesify",
    "Sales Pipeline",
    "Lead Management",
    "Kanban Deals",
    "Sales Dashboard",
  ],
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Pipesify — Lead Management & Sales Pipeline CRM",
    description:
      "Turn leads into lasting relationships. A modern, high-velocity CRM for tracking contacts, closing deals, and accelerating revenue.",
    siteName: "Pipesify",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Anti-flicker script for dark/light mode */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('pipesify-theme');
                const dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (dark) document.documentElement.classList.add('dark');
                else document.documentElement.classList.remove('dark');
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
