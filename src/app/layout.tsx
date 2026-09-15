import type { Metadata } from 'next';
import './globals.css';
import { PetCareProvider } from '@/context/PetCareContext';
import { ThemeProvider } from '@/context/ThemeContext';
import OrganicBackground from '@/components/ui/OrganicBackground';
import Navbar from '@/components/layout/Navbar';
import MobileNav from '@/components/layout/MobileNav';

export const metadata: Metadata = {
  title: 'PetCare — Everything your pet needs, in one place.',
  description: 'Comprehensive modern pet care management & assistance platform. Track health records, vaccinations, nutrition, medications, veterinary visits, and AI triage guidance.',
  keywords: ['pet care', 'dog health', 'cat care', 'pet vaccination tracker', 'pet health records', 'veterinary locator', 'pet symptom checker'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('petcare-theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased selection:bg-emerald-500 selection:text-white">
        <ThemeProvider>
          <PetCareProvider>
            <OrganicBackground />
            <Navbar />
            <main className="flex-1 z-10 flex flex-col">
              {children}
            </main>
            <MobileNav />
          </PetCareProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
