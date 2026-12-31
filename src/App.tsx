import React from "react";
import { Header } from "./sections/Header/Header";
import { Hero } from "./sections/Hero/Hero";
import { Services } from "./sections/Services/Services";
import { Barbers } from "./sections/Barbers/Barbers";
import { Atmosphere } from "./sections/Atmosphere/Atmosphere";
import { Location } from "./sections/Location/Location";
import { Footer } from "./sections/Footer/Footer";
import { MusicBar } from "./components/MusicBar/MusicBar";
import { AudioSyncProvider } from "./context/AudioSyncContext";

export const App: React.FC = () => {
  return (
    <AudioSyncProvider>
      <div className="app-shell">
        <Header />
        <main>
          <Hero videoSrc="/videos/main-video.mp4" />
          <Services />
          <Barbers />
          <Atmosphere />
          <Location />
        </main>
        <Footer />
        <MusicBar />
      </div>
    </AudioSyncProvider>
  );
};

export default App;
