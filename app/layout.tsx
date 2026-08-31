import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Surisetti Harshitha | AI Developer & Data Scientist Portfolio",
  description: "Official portfolio of Surisetti Harshitha — AI Developer, Data Scientist, and Cloud Enthusiast specializing in GenAI, AWS Lambda, and Azure Cloud Architecture.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
