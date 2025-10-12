"use client";

import { useEffect } from "react";
import { Building2, Users2, Globe2, Target } from "lucide-react";

export default function AboutClient() {
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };

    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const fadeElements = document.querySelectorAll('.fade-in-section');
    fadeElements.forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Overview */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold mb-6 fade-in-section">会社概要</h1>
          <p className="text-lg text-gray-600 fade-in-section">
            私たちは、テクノロジーと人間性の調和を目指し、
            より良い社会の実現に貢献します。
          </p>
        </div>

        {/* Company Information */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16 fade-in-section">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <Building2 className="h-6 w-6 text-teal-600 mr-3" />
                企業情報
              </h2>
              <dl className="space-y-4">
                <div>
                  <dt className="font-medium text-gray-700">社名</dt>
                  <dd className="mt-1 text-gray-600">株式会社 .Env</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">設立</dt>
                  <dd className="mt-1 text-gray-600">2020年4月1日</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">資本金</dt>
                  <dd className="mt-1 text-gray-600">50万円＋他社株500株</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">従業員数</dt>
                  <dd className="mt-1 text-gray-600">2名（2025年4月現在）</dd>
                </div>
              </dl>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <Users2 className="h-6 w-6 text-teal-600 mr-3" />
                経営陣
              </h2>
              <dl className="space-y-4">
                <div>
                  <dt className="font-medium text-gray-700">代表取締役社長</dt>
                  <dd className="mt-1 text-gray-600">長島　零</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">事業開発　技術担当</dt>
                  <dd className="mt-1 text-gray-600">喜多嶋　美伶</dd>
                </div>

              </dl>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 fade-in-section">
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <Globe2 className="h-6 w-6 text-teal-600 mr-3" />
              ビジョン
            </h2>
            <p className="text-gray-600">
              テクノロジーと人間性の調和を実現し、
              持続可能な社会づくりに貢献します。
              私たちは、革新的なソリューションと
              心のこもったサービスを通じて、
              より良い未来を創造します。
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 fade-in-section">
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <Target className="h-6 w-6 text-teal-600 mr-3" />
              ミッション
            </h2>
            <p className="text-gray-600">
              最新のテクノロジーと人間本来の価値を
              融合させることで、社会課題を解決し、
              すべての人々が活躍できる
              インクルーシブな社会を実現します。
            </p>
          </div>
        </div>

        {/* Access Information */}
        <div className="bg-white rounded-2xl shadow-lg p-8 fade-in-section">
          <h2 className="text-2xl font-semibold mb-6">アクセス</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <dl className="space-y-4">
                <div>
                  <dt className="font-medium text-gray-700">所在地</dt>
                  <dd className="mt-1 text-gray-600">
                    〒310-0913
                    <br />
                    茨城県水戸市見川町1780-12A
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">最寄り駅</dt>
                  <dd className="mt-1 text-gray-600">
                    水戸線 水戸駅 バス30分
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">電話番号</dt>
                  <dd className="mt-1 text-gray-600">029-350-5872</dd>
                </div>
              </dl>
            </div>
            <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3213.047204969799!2d140.43767267643403!3d36.35963547237615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6022247d24f45633%3A0x5e1918cb1b701081!2z44CSMzEwLTA5MTMg6Iyo5Z-O55yM5rC05oi45biC6KaL5bed55S677yR77yX77yY77yQ4oiS77yR77yS!5e0!3m2!1sja!2sjp!4v1743733758870!5m2!1sja!2sjp" 
                width="800" 
                height="300" 
                style={{ border: "0" }}
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
