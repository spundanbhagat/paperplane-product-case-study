import type { Metadata } from 'next';
import './globals.css';
import { TripProvider } from '@/lib/tripContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'FamilyStay — Family-first hotel discovery',
  description:
    'An independent family-first hotel discovery prototype exploring how family context can shape hotel recommendations, comparison and concierge assistance.',
  keywords: [
    'family hotels',
    'family trip planning',
    'hotel discovery prototype',
    'family travel research',
    'FamilyStay case study'
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917] antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <TripProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </TripProvider>
      </body>
    </html>
  );
}
