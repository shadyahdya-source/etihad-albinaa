import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, ArrowUp } from 'lucide-react';

const quickLinks = [
  { name: 'الرئيسية', href: '#home' },
  { name: 'من نحن', href: '#about' },
  { name: 'منتجاتنا', href: '#products' },
  { name: 'خدماتنا', href: '#services' },
];

const serviceLinks = [
  { name: 'العروض والخصومات', href: '#offers' },
  { name: 'طلب عرض سعر', href: '#quotation' },
  { name: 'تواصل معنا', href: '#contact' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <img
                src="/10.png"
                alt="شعار اتحاد البناء"
                className="h-20 w-auto"
                title="اتحاد البناء"
              />
            </a>
            <p className="text-white/70 leading-relaxed mb-6">
              شريكك الموثوق لتوفير أفضل مواد البناء بأعلى جودة وأسعار تنافسية.
              نخدم المقاولين والتجار والأفراد منذ أكثر من 10 سنوات.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary-500 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-secondary-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">خدماتنا</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-secondary-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/90">+966 50 000 0000</p>
                  <p className="text-white/60 text-sm">+966 12 000 0000</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/90">info@etehad-alarbunaa.sa</p>
                  <p className="text-white/60 text-sm">sales@etehad-alarbunaa.sa</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/90">شارع الملك فهد</p>
                  <p className="text-white/60 text-sm">الرياض، المملكة العربية السعودية</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm text-center md:text-right">
            © {new Date().getFullYear()} اتحاد البناء. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
              سياسة الخصوصية
            </a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
              الشروط والأحكام
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 left-8 w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center shadow-lg hover:bg-secondary-600 transition-colors z-40"
        aria-label="العودة للأعلى"
      >
        <ArrowUp className="w-5 h-5 text-white" />
      </button>
    </footer>
  );
}
