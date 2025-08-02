import React, {useEffect} from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Category from "./components/Category";
import Delivery from "./components/Delivery";
import Restaurant from "./components/Restaurant";
import MobileApp from './components/MobileApp';
import Client from './components/Client';
import Newspaper from "./components/Newspaper";
import Footer from "./components/Footer";
import AOS from 'aos';
import 'aos/dist/aos.css';

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 2000, 
      easing: 'ease-in-out',
    });
  }, []);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Category />
        <Delivery />
        <Restaurant />
        <MobileApp />
        <Client />
      </main>
      <Newspaper />
      <Footer />
    </>
  );
};

export default App;
