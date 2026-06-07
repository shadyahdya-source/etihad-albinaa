import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Offers from './components/Offers';
import Testimonials from './components/Testimonials';
import Quotation from './components/Quotation';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="font-arabic">
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Services />
        <WhyChooseUs />
        <Offers />
        <Testimonials />
        <Quotation />
        <Partners />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
