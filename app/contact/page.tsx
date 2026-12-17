import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "@/components/contact-form";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description: 'Env Co., Ltdへのお問い合わせページ。サービスについてのご質問やお見積りのご依頼など、お気軽にお問い合わせください。電話：090-6181-0277、所在地：茨城県水戸市。',
  keywords: [
    'お問い合わせ',
    '見積り依頼',
    'サービス相談',
    'Env Co., Ltd',
    '水戸市',
    '茨城県',
    'ソフトウェア開発相談',
    'ホームページ制作相談',
    'TEATE相談',
    '業務システム開発相談'
  ],
  openGraph: {
    title: 'お問い合わせ | Env Co., Ltd',
    description: 'Env Co., Ltdへのお問い合わせページ。サービスについてのご質問やお見積りのご依頼など、お気軽にお問い合わせください。',
    images: ['/logo2.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'お問い合わせ | Env Co., Ltd',
    description: 'Env Co., Ltdへのお問い合わせページ。サービスについてのご質問やお見積りのご依頼など、お気軽にお問い合わせください。',
    images: ['/logo2.png'],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8">お問い合わせ</h1>
          <p className="text-gray-600 text-center mb-12">
            サービスについてのご質問や、お見積りのご依頼など、
            お気軽にお問い合わせください。
          </p>

          <div className="grid md:grid-cols-1 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-6">連絡先情報</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-teal-600 mr-3 mt-1" />
                    <div>
                      <p className="font-medium">所在地</p>
                      <p className="text-gray-600">茨城県水戸市</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-teal-600 mr-3 mt-1" />
                    <div>
                      <p className="font-medium">電話番号</p>
                      <p className="text-gray-600">
                        <a
                          href="tel:090-6181-0277"
                          className="hover:text-teal-600 hover:underline transition-colors"
                        >
                          090-6181-0277
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-teal-600 mr-3 mt-1" />
                    <div>
                      <p className="font-medium">メールアドレス</p>
                      <p className="text-gray-600">
                        <a
                          href="mailto:info@dot-env.co.jp"
                          className="hover:text-teal-600 hover:underline transition-colors"
                        >
                          info@dot-env.co.jp
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4">営業時間</h2>
                <p className="text-gray-600">
                  平日: 9:00 - 18:00
                  <br />
                  土日祝: 休業（ご連絡は対応可能）
                </p>
              </div>
            </div>

            {/* Contact Form
            <ContactForm /> */}
          </div>
        </div>
      </div>
    </div>
  );
}