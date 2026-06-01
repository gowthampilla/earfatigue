import type { Metadata } from "next";
// Your font imports will be here...
import "./globals.css";

export const metadata: Metadata = {
  title: "AudioFatigue | Cognitive Audio Analysis",
  description: "Analyze cognitive audio fatigue from daily earphone usage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Add our custom classes to the body tag */}
      <body className={`bg-black text-white antialiased selection:bg-white/20 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}