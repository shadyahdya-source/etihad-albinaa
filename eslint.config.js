import { Building2, Factory, Warehouse, Truck, Shield, Award } from 'lucide-react';

const partners = [
  { name: 'شركة الأسمنت العربية', icon: Building2 },
  { name: 'مصنع الحديد والصلب', icon: Factory },
  { name: 'مجموعة الطوب الأبيض', icon: Warehouse },
  { name: 'شركة المواد العازلة', icon: Shield },
  { name: 'مصنع السيراميك الحديث', icon: Building2 },
  { name: 'شركة النقل الموحد', icon: Truck },
];

const certifications = [
  'ISO 9001:2015',
  'ISO 14001:2015',
  'OHSAS 18001',
  'SASO Certified',
];

export default function Partners() {
  return (
    <section className="py-20 lg:py-32 bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            شركاؤنا
          </span>
          <h2 className="section-title">شركاء النجاح</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            نتعاون مع أفضل الموردين والشركات المصنعة لتوفير أعلى جودة لعملائنا
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 flex flex-col items-center justify-center gap-4 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                <partner.icon className="w-8 h-8 text-primary-400 group-hover:text-primary-600 transition-colors" />
              </div>
              <p className="text-center text-sm font-medium text-gray-700 group-hover:text-primary-800 transition-colors">
                {partner.name}
              </p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-gradient-to-l from-primary-600 to-primary-800 rounded-3xl p-10 lg:p-14">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                شهادات الجودة والاعتماد
              </h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                نلتزم بأعلى معايير الجودة والسلامة في جميع عملياتنا، مما يضمن
                تقديم منتجات وخدمات متميزة لعملائنا.
              </p>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium"
                  >
                    <Award className="w-4 h-4" />
                    {cert}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <p className="text-4xl font-bold text-white mb-2">50+</p>
                <p className="text-white/70 text-sm">مورد معتمد</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <p className="text-4xl font-bold text-white mb-2">100%</p>
                <p className="text-white/70 text-sm">منتجات أصلية</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <p className="text-4xl font-bold text-white mb-2">24/7</p>
                <p className="text-white/70 text-sm">خدمة متواصلة</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <p className="text-4xl font-bold text-white mb-2">10+</p>
                <p className="text-white/70 text-sm">سنوات خبرة</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
