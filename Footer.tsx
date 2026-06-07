import { Building, Hammer, Layers, Droplets, Box, Sparkles, Grid3x3, Paintbrush, Shield, Droplet, Zap, Home } from 'lucide-react';

const products = [
  {
    name: 'الأسمنت',
    description: 'أسمنت عالي الجودة من أفضل الماركات العالمية والمحلية لضمان متانة البناء',
    icon: Building,
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'الحديد',
    description: 'حديد التسليح بجميع المقاسات والأنواع بمواصفات عالية الجودة',
    icon: Hammer,
    image: 'https://images.pexels.com/photos/12944222/pexels-photo-12944222.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'الطوب',
    description: 'طوب عازل للحرارة والصوت بجميع المقاسات والأشكال',
    icon: Layers,
    image: 'https://images.pexels.com/photos/2101726/pexels-photo-2101726.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'الرمل',
    description: 'رمل نظيف ومغسول لجميع أعمال البناء والخلطات',
    icon: Droplets,
    image: 'https://images.pexels.com/photos/2101726/pexels-photo-2101726.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'الزلط',
    description: 'زلط بجميع المقاسات للبناء والخرسانة بطبيقة عالية',
    icon: Box,
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'الجبس',
    description: 'جبس بورد وأسقف معلقة بتصاميم حديثة وعالية الجودة',
    icon: Sparkles,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'السيراميك',
    description: 'سيراميك وبورسلين بأشكال وألوان عصرية للأرضيات والجدران',
    icon: Grid3x3,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'مواد التشطيب',
    description: 'دهانات وأصباغ ومواد تشطيب عالية الجودة',
    icon: Paintbrush,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'العوازل',
    description: 'مواد عزل مائي وحراري لحماية المباني',
    icon: Shield,
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'مواسير السباكة',
    description: 'مواسير بلاستيك ومعدني بجميع المقاسات',
    icon: Droplet,
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'الأدوات الكهربائية',
    description: 'أسلاك ومفاتيح وفيش ومواد كهربائية معتمدة',
    icon: Zap,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'مواد التشطيب الحديثة',
    description: 'أحدث صيحات الديكور ومواد التشطيب العصرية',
    icon: Home,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function Products() {
  return (
    <section id="products" className="py-20 lg:py-32 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-700 rounded-full text-sm font-medium mb-4">
            منتجاتنا
          </span>
          <h2 className="section-title">كل ما تحتاجه لمشروعك</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            نوفر مجموعة شاملة من مواد البناء والتشطيب بأعلى جودة وأفضل الأسعار
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="group card overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent opacity-60" />
                <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <product.icon className="w-6 h-6 text-primary-600" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary-800 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                <button className="w-full py-3 bg-primary-50 text-primary-600 font-medium rounded-lg hover:bg-primary-100 transition-colors">
                  اطلب عرض سعر
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            لم تجد ما تبحث عنه؟ تواصل معنا مباشرة
          </p>
          <a href="#contact" className="btn-primary inline-flex">
            تواصل معنا الآن
          </a>
        </div>
      </div>
    </section>
  );
}
