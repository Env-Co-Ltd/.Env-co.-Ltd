"use client";

import { useEffect } from "react";
import { Mail, Phone, HistoryIcon, ExternalLink } from "lucide-react";

export default function StaffClient() {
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
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold mb-6 fade-in-section">スタッフ紹介</h1>
          <p className="text-lg text-gray-600 fade-in-section">
            経験豊富なメンバーがお客様のプロジェクトをサポートします
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* CEO */}
          <div className="bg-white rounded-2xl shadow-lg p-8 fade-in-section">
            <div className="text-center mb-6">
              <img 
                src="/rei.jpg" 
                alt="長島 零" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h2 className="text-2xl font-semibold">長島 零</h2>
              <p className="text-teal-600 font-medium">代表取締役社長</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <HistoryIcon className="h-5 w-5 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">経歴</h3>
                  <p className="text-gray-600 text-sm">
                    豊富なIT業界経験を持ち、技術とビジネスの両面から
                    お客様の課題解決に取り組みます。
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="h-5 w-5 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">連絡先</h3>
                  <p className="text-gray-600 text-sm">info@dot-env.co.jp</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTO */}
          <div className="bg-white rounded-2xl shadow-lg p-8 fade-in-section">
            <div className="text-center mb-6">
              <img 
                src="/wokasiki_logo.svg" 
                alt="ヲかしき" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h2 className="text-2xl font-semibold">{'M×"{\u00A0\u00A0}="（ヲかしき）'}</h2>
              <p className="text-teal-600 font-medium">事業開発 技術　協力会社</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <HistoryIcon className="h-5 w-5 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">経歴</h3>
                  <p className="text-gray-600 text-sm">
                    最新技術に精通し、革新的なソリューションの
                    開発と事業戦略の立案を担当します。
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="h-5 w-5 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">連絡先</h3>
                  <a
                    href="https://wokasiki.life/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-teal-600 hover:text-teal-700 hover:underline text-sm transition-colors"
                  >
                    <span>https://wokasiki.life/</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Contact */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 fade-in-section">
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-6">会社連絡先</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-center justify-center">
                <a
                  href="tel:090-6181-0277"
                  className="inline-flex items-center text-gray-600 hover:text-teal-600 hover:underline transition-colors"
                >
                  <Phone className="h-6 w-6 text-teal-600 mr-3" aria-hidden="true" />
                  <span>090-6181-0277</span>
                </a>
              </div>

              <div className="flex items-center justify-center">
                <a
                  href="mailto:info@dot-env.co.jp"
                  className="inline-flex items-center text-gray-600 hover:text-teal-600 hover:underline transition-colors"
                >
                  <Mail className="h-6 w-6 text-teal-600 mr-3" aria-hidden="true" />
                  <span>info@dot-env.co.jp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
