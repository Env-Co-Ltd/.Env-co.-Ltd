import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/components/header';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: {
    default: 'Env Co., Ltd - Beyond Digital to the Era of Spirit',
    template: '%s | Env Co., Ltd'
  },
  description: 'Env Co., Ltdは最新技術を活用したソフトウェア開発、人材育成、福祉サービスを提供。AIX-WEB（ホームページ制作）、TEATE（福祉・介護支援）、業務システム開発など、お客様のニーズに最適化したソリューションを提供します。',
  keywords: [
    'ソフトウェア開発',
    'ホームページ制作',
    'AIX-WEB',
    'TEATE',
    '福祉システム',
    '介護支援',
    '業務システム',
    '人材育成',
    'IT研修',
    'Next.js',
    'React',
    'システム開発',
    'Webアプリケーション',
    'モバイルアプリ',
    'クラウドソリューション',
    'SEO対策',
    'レスポンシブデザイン'
  ],
  authors: [{ name: 'Env Co., Ltd' }],
  creator: 'Env Co., Ltd',
  publisher: 'Env Co., Ltd',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: '/',
    title: 'Env Co., Ltd - Beyond Digital to the Era of Spirit',
    description: 'Env Co., Ltdは最新技術を活用したソフトウェア開発、人材育成、福祉サービスを提供。AIX-WEB、TEATE、業務システム開発など、お客様のニーズに最適化したソリューションを提供します。',
    images: [
      {
        url: '/logo2.png',
        width: 1200,
        height: 630,
        alt: 'Env Co., Ltd - Beyond Digital to the Era of Spirit',
      }
    ],
    siteName: 'Env Co., Ltd',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Env Co., Ltd - Beyond Digital to the Era of Spirit',
    description: 'Env Co., Ltdは最新技術を活用したソフトウェア開発、人材育成、福祉サービスを提供。AIX-WEB、TEATE、業務システム開発など、お客様のニーズに最適化したソリューションを提供します。',
    images: ['/logo2.png'],
    creator: '@env_co_ltd',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Env Co., Ltd",
    "description": "最新技術を活用したソフトウェア開発、人材育成、福祉サービスを提供",
    "url": process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
    "logo": `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/logo2.png`,
    "sameAs": [
      "https://aix-web.dot-env.co.jp/",
      "https://teate.help/"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": "Japanese"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "JP"
    },
    "foundingDate": "2024",
    "services": [
      {
        "@type": "Service",
        "name": "AIX-WEB",
        "description": "AI × プロで5万円のホームページ制作",
        "url": "https://aix-web.dot-env.co.jp/"
      },
      {
        "@type": "Service", 
        "name": "TEATE",
        "description": "福祉・介護支援プラットフォーム",
        "url": "https://teate.help/"
      },
      {
        "@type": "Service",
        "name": "業務システム開発",
        "description": "お客様のニーズに完全対応したカスタムシステム構築"
      },
      {
        "@type": "Service",
        "name": "人材育成",
        "description": "次世代IT人材の育成と技術研修プログラム"
      }
    ]
  };

  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.png" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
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