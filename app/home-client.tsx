"use client";

import { useEffect } from "react";
import { ArrowRight, Code, Users, Heart } from "lucide-react";
import Link from "next/link";

export default function HomeClient() {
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
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-[url('https://unsplash.com/ja/%E5%86%99%E7%9C%9F/%E7%99%BD%E3%81%84%E3%82%BF%E3%83%B3%E3%83%9D%E3%83%9D%E3%81%AE%E3%82%AF%E3%83%AD%E3%83%BC%E3%82%BA%E3%82%A2%E3%83%83%E3%83%97%E5%86%99%E7%9C%9F-XxvXRmsH860')]"
            style={{
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed"
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-teal-900/90 via-teal-800/75 to-white" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-up">
            Beyond Digital to the
            <br />
            <span className="text-teal-300">Era of Spirit</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 mx-auto max-w-2xl animate-fade-up animation-delay-200 leading-relaxed">
            デジタルを超えて、精神の時代へ。
            <br />
            私たちは技術と人間性の調和を目指し、
            <br />
            新しい価値を創造します。
          </p>

          <div className="flex justify-center">
          <img
              src="/icon.png"
              alt="Env Co., Ltd"
              className="h-36 w-auto bg-white rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 fade-in-section">
            サービス
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Development Card */}
            <div className="fade-in-section group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Code className="h-12 w-12 text-teal-600 mb-6" />
              <h3 className="text-xl font-semibold mb-4">自社開発</h3>
              <p className="text-gray-600 mb-6">
                最新技術を活用した革新的なソリューションの開発。
                お客様のニーズに合わせた柔軟な対応を提供します。
              </p>
              <Link href="/services#development" className="text-teal-600 hover:text-teal-700 font-medium inline-flex items-center">
                詳しく見る <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {/* HR Development Card */}
            <div className="fade-in-section group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Users className="h-12 w-12 text-teal-600 mb-6" />
              <h3 className="text-xl font-semibold mb-4">人材育成</h3>
              <p className="text-gray-600 mb-6">
                次世代のIT人材を育成。技術力と人間性の両面から、
                総合的な成長をサポートします。
              </p>
              <Link href="/services#hr" className="text-teal-600 hover:text-teal-700 font-medium inline-flex items-center">
                詳しく見る <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {/* Welfare Services Card */}
            <div className="fade-in-section group bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Heart className="h-12 w-12 text-teal-600 mb-6" />
              <h3 className="text-xl font-semibold mb-4">福祉サービス</h3>
              <p className="text-gray-600 mb-6">
                テクノロジーを活用した新しい福祉の形。
                誰もが活躍できる社会づくりに貢献します。
              </p>
              <Link href="/services#welfare" className="text-teal-600 hover:text-teal-700 font-medium inline-flex items-center">
                詳しく見る <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
