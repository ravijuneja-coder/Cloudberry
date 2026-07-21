import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Categories from './components/Categories';
import Products from './components/Products';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import SparkleCursor from './components/SparkleCursor';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <SparkleCursor />
      <Header scrolled={scrolled} />
      <Hero />
      <Stats />
      <Categories />
      <Products />
      <WhyUs />
      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;
