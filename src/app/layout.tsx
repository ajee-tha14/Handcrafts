import type { Metadata } from 'next';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { StoreProvider } from '@/context/StoreContext';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { PageTransition } from '@/components/providers/PageTransition';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { QuickViewModal } from '@/components/layout/QuickViewModal';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'HANDCRAFTS | Art Made With Love — Handmade Artisan Marketplace',
  description:
    'Discover unique handmade creations crafted with care by Indian artisans — pottery, macramé, crochet, botanical resin, wooden crafts, and personalised gifts.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F8F4EC] text-[#382C25] selection:bg-[#B66B4D] selection:text-[#FFFDF8]">
        <AuthProvider>
          <StoreProvider>
            <SmoothScrollProvider>
              <AnnouncementBar />
              <Navbar />
              <PageTransition>{children}</PageTransition>
              <Footer />
              <CartDrawer />
              <QuickViewModal />
            </SmoothScrollProvider>
          </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
