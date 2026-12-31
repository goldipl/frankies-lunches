import type { Metadata } from "next";
import { Hanken_Grotesk, Shrikhand } from "next/font/google";
import { BagProvider } from "@/components/BagProvider";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const shrikhand = Shrikhand({
  variable: "--font-shrikhand",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Frankie's Lunches | Hot lunch, boxed and ready",
  description:
    "Sandwiches, bowls and hot plates cooked every morning and boxed for your lunch break.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hanken.variable} ${shrikhand.variable} antialiased`}>
      <body className="font-sans">
        <BagProvider>{children}</BagProvider>
      </body>
    </html>
  );
}
