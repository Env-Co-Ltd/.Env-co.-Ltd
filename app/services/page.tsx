import { ArrowRight, Code, Users, Heart, PenTool, Globe, Zap, Shield, Search, Smartphone, Clock } from "lucide-react";
import Link from "next/link";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'サービス一覧',
  description: 'Env Co., Ltdのサービス一覧。AIX-WEB（ホームページ制作）、TEATE（福祉・介護支援）、業務システム開発、人材育成、福祉サービスなど、最新技術を活用したソリューションを提供します。',
  keywords: [
    'サービス一覧',
    'AIX-WEB',
    'TEATE',
    'ホームページ制作',
    '福祉システム',
    '介護支援',
    '業務システム開発',
    '人材育成',
    'IT研修',
    'ソフトウェア開発',
    'Webアプリケーション',
    'モバイルアプリ開発',
    'クラウドソリューション'
  ],
  openGraph: {
    title: 'サービス一覧 | Env Co., Ltd',
    description: 'Env Co., Ltdのサービス一覧。AIX-WEB、TEATE、業務システム開発、人材育成など、最新技術を活用したソリューションを提供します。',
    images: ['/services.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'サービス一覧 | Env Co., Ltd',
    description: 'Env Co., Ltdのサービス一覧。AIX-WEB、TEATE、業務システム開発、人材育成など、最新技術を活用したソリューションを提供します。',
    images: ['/services.jpg'],
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-16">サービス</h1>



        {/* AIX-WEB Service */}
        <div className="mb-24" id="aix-web">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex items-center mb-6">
              <Globe className="h-8 w-8 text-blue-600 mr-4" />
              <h2 className="text-2xl font-semibold">AIX-WEB</h2>
              <span className="ml-4 px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                業界初！AI × プロの融合
              </span>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                <strong>AI × プロで、5万円のホームページを。</strong><br />
                安くても、"速く・安全で・SEOに強い" サイトを実現。最短3日・買い切り5万円でプロ品質のホームページを制作します。
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-blue-800">6つの特徴</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <Zap className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>AI構成提案 - 業界特化型AI分析</span>
                    </li>
                    <li className="flex items-start">
                      <Shield className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>セキュリティ標準装備 - 企業レベルセキュリティ</span>
                    </li>
                    <li className="flex items-start">
                      <Search className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>SEO内部対策 - 検索上位表示対策</span>
                    </li>
                    <li className="flex items-start">
                      <Smartphone className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>レスポンシブ対応 - 全デバイス完全対応</span>
                    </li>
                    <li className="flex items-start">
                      <Clock className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>高速表示 - 超高速パフォーマンス</span>
                    </li>
                    <li className="flex items-start">
                      <Code className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>プロ品質保証 - 人とAIの融合品質</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-blue-800">料金プラン</h3>
                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="text-center mb-4">
                      <div className="text-3xl font-bold text-blue-600">¥50,000</div>
                      <div className="text-sm text-gray-500">税込・買い切り・追加費用なし</div>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• 納期：最短3〜5日</li>
                      <li>• 技術：Next.js + Vercel + microCMS</li>
                      <li>• サポート：1年半（軽微修正含む）</li>
                      <li>• オプション：Googleビジネス登録等</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <a 
                  href="https://aix-web.dot-env.co.jp/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  AIX-WEB詳細を見る <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* TEATE Service */}
        <div className="mb-24" id="teate">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex items-center mb-6">
              <Heart className="h-8 w-8 text-green-600 mr-4" />
              <h2 className="text-2xl font-semibold">TEATE</h2>
              <span className="ml-4 px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                福祉・介護支援プラットフォーム
              </span>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                福祉・介護分野に特化したデジタルソリューションを提供。利用者、家族、事業者を繋ぐ包括的な支援プラットフォームです。
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-green-800">主な機能</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• 利用者管理システム</li>
                    <li>• 家族向け情報共有</li>
                    <li>• 事業者向け管理機能</li>
                    <li>• 介護記録のデジタル化</li>
                    <li>• コミュニケーション支援</li>
                    <li>• データ分析・レポート機能</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-green-800">対象事業者</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• 介護施設・デイサービス</li>
                    <li>• 訪問介護事業所</li>
                    <li>• 地域包括支援センター</li>
                    <li>• 福祉関連団体</li>
                    <li>• 自治体・行政機関</li>
                  </ul>
                </div>
              </div>
              
              <div className="text-center">
                <a 
                  href="https://teate.help/introduction" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                >
                  TEATE詳細を見る <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Business Systems Service */}
        <div className="mb-24" id="business-systems">
          <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex items-center mb-6">
              <Code className="h-8 w-8 text-purple-600 mr-4" />
              <h2 className="text-2xl font-semibold">業務システム・個別最適化</h2>
              <span className="ml-4 px-3 py-1 bg-purple-100 text-purple-800 text-sm font-medium rounded-full">
                お客様のニーズに完全対応
              </span>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                お客様の業務プロセスや特殊な要件に合わせて、完全にカスタマイズされた業務システムを構築します。
                既存システムとの連携や、段階的な移行もサポートいたします。
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-purple-800">開発領域</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• 在庫管理システム</li>
                    <li>• 顧客管理システム（CRM）</li>
                    <li>• 人事・給与管理システム</li>
                    <li>• 財務・会計システム</li>
                    <li>• 営業支援システム</li>
                    <li>• 製造管理システム</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-purple-800">技術スタック</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Next.js / React</li>
                    <li>• Node.js / Express</li>
                    <li>• PostgreSQL / MySQL</li>
                    <li>• AWS / Azure / GCP</li>
                    <li>• Docker / Kubernetes</li>
                    <li>• GraphQL / REST API</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-purple-800">サポート内容</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• 要件定義・設計</li>
                    <li>• 開発・テスト</li>
                    <li>• デプロイ・運用開始</li>
                    <li>• 保守・メンテナンス</li>
                    <li>• 機能追加・改修</li>
                    <li>• ユーザートレーニング</li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
                <h3 className="text-lg font-semibold mb-4 text-purple-800">開発の流れ</h3>
                <div className="grid md:grid-cols-5 gap-4 text-sm">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-semibold mx-auto mb-2">1</div>
                    <div className="font-medium">ヒアリング</div>
                    <div className="text-gray-500">要件整理</div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-semibold mx-auto mb-2">2</div>
                    <div className="font-medium">設計</div>
                    <div className="text-gray-500">システム設計</div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-semibold mx-auto mb-2">3</div>
                    <div className="font-medium">開発</div>
                    <div className="text-gray-500">実装・テスト</div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-semibold mx-auto mb-2">4</div>
                    <div className="font-medium">デプロイ</div>
                    <div className="text-gray-500">本番環境構築</div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-semibold mx-auto mb-2">5</div>
                    <div className="font-medium">運用</div>
                    <div className="text-gray-500">保守・サポート</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Others Service */}
        <div className="mb-24" id="others">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex items-center mb-6">
              <PenTool className="h-8 w-8 text-teal-600 mr-4" />
              <h2 className="text-2xl font-semibold">その他サービス</h2>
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
        <div className="mb-24" id="welfare">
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

        {/* Development Service */}
        <div className="mb-12" id="development">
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