import { ArrowRight, Code, Users, Heart, PenTool } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-16">サービス</h1>

        {/* Development Service */}
        <div className="mb-24" id="development">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex items-center mb-6">
              <Code className="h-8 w-8 text-teal-600 mr-4" />
              <h2 className="text-2xl font-semibold">自社開発</h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                最新技術を活用した革新的なソリューションの開発を行っています。
                お客様のニーズに合わせた柔軟な対応と、高品質なシステム開発を提供します。
              </p>
              <ul className="space-y-4 text-gray-600">
                <li>• Web アプリケーション開発</li>
                <li>• モバイルアプリケーション開発</li>
                <li>• クラウドソリューション</li>
                <li>• システムインテグレーション</li>
              </ul>
              <img src="/services.jpg" alt="services" className="w-full h-auto mx-auto mt-12" />
            </div>
          </div>
        </div>

        {/* HR Development Service */}
        <div className="mb-24" id="hr">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex items-center mb-6">
              <Users className="h-8 w-8 text-teal-600 mr-4" />
              <h2 className="text-2xl font-semibold">人材育成</h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                次世代のIT人材を育成します。技術力と人間性の両面から、
                総合的な成長をサポートし、業界をリードする人材を育てます。
              </p>
              <ul className="space-y-4 text-gray-600">
                <li>• 技術研修プログラム</li>
                <li>• リーダーシップ開発</li>
                <li>• メンタリング制度</li>
                <li>• キャリア開発支援</li>
              </ul>
              <img src="/ToBe.png" alt="services" className="w-1/3 h-auto mx-auto mt-12" />
            </div>
          </div>
        </div>

        {/* Welfare Service */}
        <div className="mb-12" id="welfare">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex items-center mb-6">
              <Heart className="h-8 w-8 text-teal-600 mr-4" />
              <h2 className="text-2xl font-semibold">福祉サービス</h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                テクノロジーを活用した新しい福祉の形を提案します。
                誰もが活躍できる社会づくりに貢献し、より良い未来を創造します。
              </p>
              <ul className="space-y-4 text-gray-600">
                <li>• 福祉施設向けシステム開発</li>
                <li>• バリアフリーソリューション</li>
                <li>• 介護支援テクノロジー</li>
                <li>• 地域コミュニティ支援</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Others Service */}
        <div className="mb-12" id="others">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex items-center mb-6">
              <PenTool className="h-8 w-8 text-teal-600 mr-4" />
              <h2 className="text-2xl font-semibold">その他</h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                地方創生、地域密着、日常にあるテクノロジーの活用の啓蒙、SNSメディア展開
              </p>
              <ul className="space-y-4 text-gray-600">
                <li>• 日常のテクノロジーを身近にする発信</li>
                <li>• 情シスのアドバイス、PC導入やSaasの選定のお手伝い</li>
                <li>• 起業アイデアのアドバイス</li>
                <li>• 各種相談を承っています</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            サービスについて詳しく知りたい方は、お気軽にお問い合わせください。
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors"
          >
            お問い合わせ <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}