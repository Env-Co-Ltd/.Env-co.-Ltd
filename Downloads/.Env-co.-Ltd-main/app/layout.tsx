import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/components/header';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Env Co., Ltd - Beyond Digital to the Era of Spirit',
  description: 'Leading the way in software development, human resource development, and welfare services',
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: 'Env Co., Ltd - Beyond Digital to the Era of Spirit',
    description: 'Leading the way in software development, human resource development, and welfare services',
    images: ['/logo2.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Env Co., Ltd - Beyond Digital to the Era of Spirit',
    description: 'Leading the way in software development, human resource development, and welfare services',
    images: ['/logo2.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.png" />
        <link rel="apple-touch-icon" href="/icon.png" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}