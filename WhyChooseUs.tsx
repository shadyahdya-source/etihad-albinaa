import { Gift, Percent, Clock, Users, CheckCircle, ArrowLeft } from 'lucide-react';

const offers = [
  {
    title: 'عرض المقاولين',
    discount: '15%',
    description: 'خصم 15% على جميع المواد للمقاولين المسجلين لدينا',
    features: ['توصيل مجاني', 'ضمان الجودة', 'سداد آجل', 'دعم فني'],
    badge: 'الأكثر طلباً',
    popular: true,
  },
  {
    title: 'عرض المشروعات الكبرى',
    discount: '20%',
    description: 'خصم 20% للمشروعات السكنية والتجارية الكبيرة',
    features: ['توريد مباشر', 'جدولة التوصيل', 'استشارات مجانية', 'أسعار ثابتة'],
    badge: null,
    popular: false,
  },
  {
    title: 'عرض التجار',
    discount: 'أفضليات',
    description: 'برنامج شراكة خاص للتجار مع مزايا حصرية',
    features: ['أسعار جملة', 'أولوية التوريد', 'تسهيلات سداد', 'تسويق مشترك'],
    badge: 'جديد',
    popular: false,
  },
];

export default function Offers() {
  return (
    <section id="offers" className="py-20 lg:py-32 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-700 rounded-full text-sm font-medium mb-4">
            العروض والخصومات
          </span>
          <h2 className="section-title">العروض الحصرية</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            احصل على أفضل الخصومات عند شراء كميات كبيرة من مواد البناء. عروض
            خاصة للمقاولين والشركات والمشروعات السكنية والتجارية.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                offer.popular
                  ? 'bg-primary-600 text-white shadow-2xl scale-105'
                  : 'bg-gray-50 hover:bg-white hover:shadow-xl'
              }`}
            >
              {/* Badge */}
              {offer.badge && (
                <div
                  className={`absolute -top-3 right-6 px-4 py-1 rounded-full text-sm font-bold ${
                    offer.popular
                      ? 'bg-secondary-500 text-white'
                      : 'bg-primary-500 text-white'
                  }`}
                >
                  {offer.badge}
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                  offer.popular ? 'bg-white/20' : 'bg-primary-100'
                }`}
              >
                <Gift
                  className={`w-8 h-8 ${offer.popular ? 'text-white' : 'text-primary-600'}`}
                />
              </div>

              {/* Discount */}
              <div className="flex items-baseline gap-2 mb-4">
                <span
                  className={`text-5xl font-bold ${
                    offer.popular ? 'text-secondary-400' : 'text-secondary-500'
                  }`}
                >
                  {offer.discount}
                </span>
                <span
                  className={`text-lg ${offer.popular ? 'text-white/80' : 'text-gray-500'}`}
                >
                  خصم
                </span>
              </div>

              {/* Title */}
              <h3
                className={`text-2xl font-bold mb-3 ${offer.popular ? 'text-white' : 'text-primary-800'}`}
              >
                {offer.title}
              </h3>

              {/* Description */}
              <p
                className={`mb-6 ${offer.popular ? 'text-white/80' : 'text-gray-600'}`}
              >
                {offer.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {offer.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle
                      className={`w-5 h-5 ${
                        offer.popular ? 'text-secondary-400' : 'text-secondary-500'
                      }`}
                    />
                    <span className={offer.popular ? 'text-white/90' : 'text-gray-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                  offer.popular
                    ? 'bg-secondary-500 text-white hover:bg-secondary-600'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                <span>اطلب الآن</span>
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center bg-gradient-to-l from-primary-600 to-primary-800 rounded-2xl p-10 lg:p-14">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              هل لديك مشروع خاص؟
            </h3>
            <p className="text-white/80 text-lg mb-8">
              تواصل معنا للحصول على عرض سعر مخصص لمشروعك مع خصومات وحلول
              تمويلية مناسبة
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#contact" className="btn-primary bg-secondary-500 hover:bg-secondary-600">
                <Clock className="w-5 h-5" />
                <span>احجز موعداً استشارياً</span>
              </a>
              <a href="#quotation" className="btn-secondary">
                <Users className="w-5 h-5" />
                <span>طلب عرض سعر</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
