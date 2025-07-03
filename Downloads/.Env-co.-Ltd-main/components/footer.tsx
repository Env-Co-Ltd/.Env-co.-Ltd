const Footer = () => {
  return (
    <footer className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <img
              src="/logo2.png"
              alt="Env Co., Ltd"
              className="h-8 w-auto mb-4"
            />
            <p className="text-gray-600 max-w-md">
              Beyond Digital to the Era of Spirit - デジタルを超えて、精神の時代へ。
              私たちは技術と人間性の調和を目指します。
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">サービス</h3>
            <ul className="space-y-2">
              <li>
                <a href="/services#development" className="text-gray-600 hover:text-teal-600">
                  自社開発
                </a>
              </li>
              <li>
                <a href="/services#hr" className="text-gray-600 hover:text-teal-600">
                  人材育成
                </a>
              </li>
              <li>
                <a href="/services#welfare" className="text-gray-600 hover:text-teal-600">
                  福祉サービス
                </a>
              </li>
              <li>
                <a href="/services#welfare" className="text-gray-600 hover:text-teal-600">
                  その他
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">お問い合わせ</h3>
            <address className="not-italic text-gray-600">
            　<p>株式会社.Env</p>
              <p>〒310-0913</p>
              <p>茨城県水戸市見川町1780-12A</p>
              <p className="mt-2">TEL: 029-350-5872</p>

            </address>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500">
            © {new Date().getFullYear()} Env Co., Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;