import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { SplashScreen } from "./components/SplashScreen";
import { Hero } from "./components/Hero";
import { Gallery } from "./components/Gallery";
import { Timeline } from "./components/Timeline";
import { Letter } from "./components/Letter";
import { FinalMessage } from "./components/FinalMessage";
import { Footer } from "./components/Footer";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  // Prevent scrolling while splash screen is active
  useEffect(() => {
    if (showSplash) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showSplash]);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onOpen={() => setShowSplash(false)} />}
      </AnimatePresence>
      
      <main className="w-full min-h-screen bg-primary">
        <Hero />
        <Gallery />
        <Timeline />
        <Letter />
        <FinalMessage />
        <Footer />
      </main>
    </>
  );
}

export default App;
