import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';

// 页面组装：导航 + 三个内容区块 + 页脚
export default function App() {
  return (
    <div className="min-h-screen bg-base text-content">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
