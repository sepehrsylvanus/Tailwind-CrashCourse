import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

const App = () => {
  return <div className="relative min-h-screen bg-dark-900 text-text-primary overflow-x-hidden">
         {/* Navigation */}
      <Navbar />

      {/* Main Content */}

      <main>
            {/* Hero Section */}
        <Hero />

      </main>
  </div>;
};

export default App;
