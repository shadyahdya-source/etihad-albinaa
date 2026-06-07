import { Building2, Users, Award, Truck, CheckCircle } from 'lucide-react';

const stats = [
  { value: '+500', label: 'عميل', icon: Users },
  { value: '+100', label: 'مشروع', icon: Building2 },
  { value: '+10', label: 'سنوات خبرة', icon: Award },
  { value: '+1000', label: 'طلب تم تسليمه', icon: Truck },
];

const features = [
  'موردين معتمدين وموثوقين',
  'فريق متخصص ذو خبرة عالية',
  'ضمان الجودة على جميع المنتجات',
  'أسعار تنافسية للجملة',
  'خدمة توصيل سريعة وموثوقة',
  'دعم فني متواصل',
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-gray-50 overflow-hidden">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            من نحن
          </span>
          <h2 className="section-title">شريكك الموثوق في عالم البناء</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            اتحاد البناء شركة متخصصة في توفير مواد البناء والتشطيبات بجودة عالية
            وأسعار تنافسية
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Construction team"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 w-64 animate-float">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary-800">10+</p>
                  <p className="text-gray-500 text-sm">سنوات من التميز</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-secondary-500 h-2 rounded-full w-4/5" />
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute -z-10 -top-10 -right-10 w-40 h-40 bg-secondary-500/20 rounded-full blur-3xl" />
            <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-primary-500/20 rounded-full blur-3xl" />
          </div>

          {/* Content Section */}
          <div>
            <h3 className="text-2xl lg:text-3xl font-bold text-primary-800 mb-6">
              نحن هنا لندعم مشروعك من الألف إلى الياء
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              اتحاد البناء شركة متخصصة في توفير مواد البناء والتشطيبات بجودة عالية
              وأسعار تنافسية. نهدف إلى دعم المقاولين والتجار وأصحاب المشروعات من
              خلال توفير كافة احتياجات البناء مع الالتزام بالجودة والمواعيد
              وخدمة العملاء المتميزة.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              منذ تأسيسنا، نحرص على تقديم أفضل الخدمات والمنتجات لعملائنا، مع
              التزامنا بتوفير حلول متكاملة تلبي جميع احتياجات البناء والتشييد.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-secondary-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary inline-flex">
              اكتشف المزيد
            </a>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 lg:mt-32 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 lg:p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-primary-600" />
              </div>
              <p className="text-4xl lg:text-5xl font-bold text-primary-800 mb-2">
                {stat.value}
              </p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
