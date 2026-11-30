import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
export const metadata: Metadata = {
 title: "Calculus Lab — A little practice. A lot of understanding.",
 description: "Explore differential calculus. Practice differentiation, related rates, and curve sketching with hints and written, step-by-step solutions.",
 applicationName: "Calculus Lab"
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><body>{children}</body></html>;
}
