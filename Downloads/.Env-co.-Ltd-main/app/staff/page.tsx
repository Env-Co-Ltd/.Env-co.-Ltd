"use client";

import { useEffect } from "react";
import { Mail, Phone, HistoryIcon } from "lucide-react";

export default function StaffPage() {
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

  const staffMembers = [
    {
      name: "長島 零",
      position: "代表取締役社長",
      image: "/rei.jpg",
      description: "チャレンジ精神、誠実さ、バスケで培ったチームワーク、思いやりと若さでITCの道を切り開く、お茶目な社長。日々様々な知識を身につけポジティブに乗り越える",
      contact: {
        email: "info@dot-env.co.jp",           
        phone: "090-6181-0277",
        portfolio: "https://efficacious-forger-788.notion.site/1acc65ef4c08800ea44cf3a063dab06c"
      }
    },
    {
      name: "喜多嶋 美玲",
      position: "事業開発　技術担当",
      image: "/mirei.jpg",
      description: "ハッカーを目指しながら、アメリカの大学でコンピューターサイエンス学部に所属。アイデアを出すことが得意で知的好奇心の塊。年齢も気にせずどんどん前に進む、人生経験豊富な面白キャラ。",
      contact: {
        email: "k-mirei@dot-env.co.jp",
        phone: "080-1206-9191",
        portfolio: "https://dandy-schooner-b2c.notion.site/Mirei-Kitajima-1ac3d968eb1f80f6b901d30b8f1fec2c"
      }
    },

  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold mb-6 fade-in-section">スタッフ紹介</h1>
          <p className="text-lg text-gray-600 fade-in-section">
            私たちのチームは、技術と人間性を兼ね備えた
            プロフェッショナルで構成されています。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {staffMembers.map((member, index) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl shadow-lg overflow-hidden fade-in-section"
            >
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full object-cover"
                  />
                </div>
                <div className="md:w-2/3 p-6">
                  <h2 className="text-xl font-semibold mb-1">{member.name}</h2>
                  <p className="text-teal-600 mb-4">{member.position}</p>
                  <p className="text-gray-600 mb-4">{member.description}</p>
                  
                  <div className="space-y-2">
                    <a
                      href={`mailto:${member.contact.email}`}
                      className="flex items-center text-gray-600 hover:text-teal-600 transition-colors"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      {member.contact.email}
                    </a>
                    <a
                      href={`tel:${member.contact.phone}`}
                      className="flex items-center text-gray-600 hover:text-teal-600 transition-colors"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      {member.contact.phone}
                    </a>
                    <a
                      href={member.contact.portfolio}
                      className="flex items-center text-gray-600 hover:text-teal-600 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <HistoryIcon className="h-4 w-4 mr-2" />
                      ポートフォリオ
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}