import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "@/components/contact-form";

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
                      <p className="text-gray-600">
                        〒310-0913
                        <br />
                        茨城県水戸市見川町1780-12
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-teal-600 mr-3 mt-1" />
                    <div>
                      <p className="font-medium">電話番号</p>
                      <p className="text-gray-600"><a href="tel:029-350-5872">029-350-5872</a></p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-teal-600 mr-3 mt-1" />
                    <div>
                      <p className="font-medium">メールアドレス</p>
                      <p className="text-gray-600"><a href="mailto:info@dot-env.co.jp">info@dot-env.co.jp</a></p>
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