import Hero from './components/Hero';
import LinksGrid from './components/LinksGrid';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen confetti-bg flex flex-col">
      <main className="flex-1 flex flex-col items-center px-4 py-8 sm:py-12">
        <Hero />
        <LinksGrid />
      </main>
      <Footer />
    </div>
  );
}

export default App;
