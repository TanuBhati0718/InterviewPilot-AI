import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";

function Home() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
    </div>
  );
}

export default Home;