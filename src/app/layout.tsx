import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Happy Girlfriend's Day | August 1st",
  description: "A handcrafted interactive digital love letter created for National Girlfriend's Day.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#F4A6C1]/30 selection:text-[#3D2B35]">
        {children}
      </body>
    </html>
  );
}
