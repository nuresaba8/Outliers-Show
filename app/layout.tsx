import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Outliers Show",
  description: "On Outliers, Anirban and Devajit dive into an unfiltered conversation that challenge the norms. They discuss everything from entrepreneurship to philosophy, and the foundations that shape how we live, learn, and grow.",
  icons: {
    icon: "/assets/01131b44f12e04e021c9bc26bb3fd2b4d98082ad.png",
    apple: "/assets/01131b44f12e04e021c9bc26bb3fd2b4d98082ad.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
