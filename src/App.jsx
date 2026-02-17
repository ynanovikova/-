import Header from "./components/Header";
import Hero from "./components/Hero";
import Process from "./components/Process";
import Works from "./components/Works";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-gray-100">
      <Header />
      <Hero />
      <Process />
      <Works />
      <About />
      <Footer />
    </div>
  );
}

export default App;
