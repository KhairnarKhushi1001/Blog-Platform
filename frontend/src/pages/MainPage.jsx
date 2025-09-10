import About from "../components/About";
import Blogs from "../components/Blogs";
import Categories from "../components/Categories";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import { useRef, useEffect } from "react";
import Lenis from "@studio-freight/lenis";


const MainPage = () => {
    const lenisRef = useRef(null);
    
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen flex pt-10 flex-col container m-auto bg-light-background dark:bg-dark-background transition-all duration-300 ">
        <Navbar lenis={lenisRef}/>
        <Hero/>
        <Blogs/>
        <Contact/>
        
    </div>
  );
};

export default MainPage;
