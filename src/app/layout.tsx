import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { MotionProvider } from '@/components/MotionProvider';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { SaberWorkspaceBar } from '@/components/SaberWorkspaceBar';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Saber Culinary — Platform Pesan Meja QR & Kasir Tanpa Komisi',
  description:
    'Platform pemesanan langsung UMKM kuliner, generator QR meja otomatis, checkout tamu tanpa akun, serta kasir Kanban dengan notifikasi WhatsApp otomatis.',
  manifest: '/manifest.json',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#0B1B32',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${bricolageGrotesque.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} overflow-x-clip`}
    >
      <body className="min-h-screen bg-sky-50 font-sans text-ink-primary antialiased selection:bg-scarlet-600/15 selection:text-scarlet-600 overflow-x-clip">
        <MotionProvider>
          <SmoothScrollProvider>
            <SaberWorkspaceBar />
            <main className="pb-16">{children}</main>
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
