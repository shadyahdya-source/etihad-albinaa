import { useState } from 'react';
import { FileText, Building, Hammer, Layers, Droplets, Box, Sparkles, Grid3x3, Shield, Droplet, Zap, Home, Send, User, Phone, Mail, ClipboardList } from 'lucide-react';

const products = [
  { name: 'الأسمنت', icon: Building },
  { name: 'الحديد', icon: Hammer },
  { name: 'الطوب', icon: Layers },
  { name: 'الرمل', icon: Droplets },
  { name: 'الزلط', icon: Box },
  { name: 'الجبس', icon: Sparkles },
  { name: 'السيراميك', icon: Grid3x3 },
  { name: 'العوازل', icon: Shield },
  { name: 'مواسير السباكة', icon: Droplet },
  { name: 'الأدوات الكهربائية', icon: Zap },
  { name: 'مواد التشطيب', icon: Home },
  { name: 'مواد التشطيب الحديثة', icon: Sparkles },
];

export default function Quotation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    projectType: '',
    selectedProducts: [] as string[],
    quantity: '',
    notes: '',
  });

  const toggleProduct = (productName: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedProducts: prev.selectedProducts.includes(productName)
        ? prev.selectedProducts.filter((p) => p !== productName)
        : [...prev.selectedProducts, productName],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="quotation" className="py-20 lg:py-32 bg-primary-800 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-y-1/2 translate-x-1/2" />
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-white/10 text-white rounded-full text-sm font-medium mb-4">
            طلب عرض سعر
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            احصل على عرض سعر مخصص
          </h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            املأ النموذج التالي وسيتواصل معك فريقنا خلال 24 ساعة لتقديم عرض سعر
            مناسب لمشروعك
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 max-w-5xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Info */}
            <div>
              <h3 className="text-xl font-bold text-primary-800 mb-6 flex items-center gap-2">
                <User className="w-5 h-5" />
                معلومات الاتصال
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    رقم الهاتف
                  </label>
                  <div className="relative">
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pr-12 pl-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    البريد الإلكتروني
                  </label>
                  <div className="relative">
                    <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pr-12 pl-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    اسم الشركة
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    placeholder="اختياري"
                  />
                </div>
              </div>
            </div>

            {/* Project Info */}
            <div>
              <h3 className="text-xl font-bold text-primary-800 mb-6 flex items-center gap-2">
                <ClipboardList className="w-5 h-5" />
                تفاصيل المشروع
              </h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    نوع المشروع
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  >
                    <option value="">اختر نوع المشروع</option>
                    <option value="residential">مشروع سكني</option>
                    <option value="commercial">مشروع تجاري</option>
                    <option value="industrial">مشروع صناعي</option>
                    <option value="infrastructure">بنية تحتية</option>
                    <option value="renovation">تجديد/ترميم</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    الكمية المتوقعة
                  </label>
                  <select
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  >
                    <option value="">اختر الحجم التقريبي</option>
                    <option value="small">صغير (مشاريع فردية)</option>
                    <option value="medium">متوسط (فيلا/مبنى صغير)</option>
                    <option value="large">كبير (مجمع سكني/تجاري)</option>
                    <option value="bulk">كميات جملة</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Selection */}
            <div>
              <h3 className="text-xl font-bold text-primary-800 mb-6 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                المواد المطلوبة
              </h3>
              <p className="text-gray-500 text-sm mb-4">
                اختر المواد التي تحتاجها لمشروعك
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {products.map((product) => (
                  <button
                    type="button"
                    key={product.name}
                    onClick={() => toggleProduct(product.name)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-3 ${
                      formData.selectedProducts.includes(product.name)
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-200 hover:border-primary-200 hover:bg-gray-50'
                    }`}
                  >
                    <product.icon className="w-5 h-5" />
                    <span className="font-medium text-sm">{product.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                ملاحظات إضافية
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
                placeholder="أضف أي تفاصيل إضافية حول متطلباتك..."
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full btn-primary flex items-center justify-center gap-2 py-4"
            >
              <Send className="w-5 h-5" />
              <span>إرسال طلب عرض السعر</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
