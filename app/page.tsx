import type { Metadata } from 'next';
import HomeClient from './home-client';

export const metadata: Metadata = {
  title: 'Beyond Digital to the Era of Spirit',
  description: 'Env Co., Ltdは最新技術を活用したソフトウェア開発、人材育成、福祉サービスを提供。AIX-WEB（ホームページ制作）、TEATE（福祉・介護支援）、業務システム開発など、お客様のニーズに最適化したソリューションを提供します。',
  keywords: [
    'Env Co., Ltd',
    'Beyond Digital to the Era of Spirit',
    'ソフトウェア開発',
    'ホームページ制作',
    'AIX-WEB',
    'TEATE',
    '福祉システム',
    '介護支援',
    '業務システム開発',
    '人材育成',
    'IT研修',
    'Next.js',
    'React',
    'システム開発',
    'Webアプリケーション',
    'モバイルアプリ',
    'クラウドソリューション',
    '水戸市',
    '茨城県'
  ],
  openGraph: {
    title: 'Beyond Digital to the Era of Spirit | Env Co., Ltd',
    description: 'Env Co., Ltdは最新技術を活用したソフトウェア開発、人材育成、福祉サービスを提供。AIX-WEB、TEATE、業務システム開発など、お客様のニーズに最適化したソリューションを提供します。',
    images: ['/logo2.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beyond Digital to the Era of Spirit | Env Co., Ltd',
    description: 'Env Co., Ltdは最新技術を活用したソフトウェア開発、人材育成、福祉サービスを提供。AIX-WEB、TEATE、業務システム開発など、お客様のニーズに最適化したソリューションを提供します。',
    images: ['/logo2.png'],
  },
};

export default function Home() {
  return <HomeClient />;
}