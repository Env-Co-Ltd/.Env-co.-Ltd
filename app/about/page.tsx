import type { Metadata } from 'next';
import AboutClient from './about-client';

export const metadata: Metadata = {
  title: '会社概要',
  description: '株式会社 .Envの会社概要。テクノロジーと人間性の調和を目指し、より良い社会の実現に貢献します。代表取締役社長：長島零、事業開発技術担当：喜多嶋美伶。',
  keywords: [
    '会社概要',
    '株式会社 .Env',
    '長島零',
    '喜多嶋美伶',
    '水戸市',
    '茨城県',
    'ソフトウェア開発会社',
    'IT企業',
    'ビジョン',
    'ミッション',
    '企業情報'
  ],
  openGraph: {
    title: '会社概要 | Env Co., Ltd',
    description: '株式会社 .Envの会社概要。テクノロジーと人間性の調和を目指し、より良い社会の実現に貢献します。',
    images: ['/logo2.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '会社概要 | Env Co., Ltd',
    description: '株式会社 .Envの会社概要。テクノロジーと人間性の調和を目指し、より良い社会の実現に貢献します。',
    images: ['/logo2.png'],
  },
};

export default function AboutPage() {
  return <AboutClient />;
}