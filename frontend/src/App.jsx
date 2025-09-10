import gsap from "gsap";
import { ReactLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import MainPage from "./pages/MainPage";

function App() {
  const lenisRef = useRef();
  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, []);

  const handleTheme = () => {
    setIsDarkTheme((theme) => !theme);
    console.log("clicked");
  };

  return (
    <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}>
      <div className="min-h-screen bg-light-background dark:bg-dark-background transition-all duration-300 ">
        <MainPage />
      </div>
    </ReactLenis>
  );
}

export default App;
