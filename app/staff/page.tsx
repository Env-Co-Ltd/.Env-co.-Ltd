import type { Metadata } from 'next';
import StaffClient from './staff-client';

export const metadata: Metadata = {
  title: 'スタッフ紹介',
  description: 'Env Co., Ltdのスタッフ紹介。代表取締役社長の長島零と事業開発技術担当の喜多嶋美伶をご紹介します。経験豊富なメンバーがお客様のプロジェクトをサポートします。',
  keywords: [
    'スタッフ紹介',
    'メンバー紹介',
    '長島零',
    '喜多嶋美伶',
    '代表取締役',
    '事業開発',
    '技術担当',
    'ITエンジニア',
    'ソフトウェア開発者',
    'プロジェクトマネージャー'
  ],
  openGraph: {
    title: 'スタッフ紹介 | Env Co., Ltd',
    description: 'Env Co., Ltdのスタッフ紹介。代表取締役社長の長島零と事業開発技術担当の喜多嶋美伶をご紹介します。',
    images: ['/mirei.jpg', '/rei.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'スタッフ紹介 | Env Co., Ltd',
    description: 'Env Co., Ltdのスタッフ紹介。代表取締役社長の長島零と事業開発技術担当の喜多嶋美伶をご紹介します。',
    images: ['/mirei.jpg', '/rei.jpg'],
  },
};

export default function StaffPage() {
  return <StaffClient />;
}