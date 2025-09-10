import { useState, useEffect } from 'react';
import { ChevronDown, Sparkles, Zap } from 'lucide-react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-6">
      <div className={`text-center space-y-8 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        
        {/* Floating decorative elements */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-primary/3 rounded-full blur-3xl animate-pulse delay-1000" />
        
        {/* Main hero content */}
        <div className="relative">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-primary mr-3 animate-spin" style={{animationDuration: '3s'}} />
            <span className="text-sm font-medium text-muted-foreground tracking-wider uppercase">
              Welcome to my Portofolio
            </span>
            <Sparkles className="w-8 h-8 text-primary ml-3 animate-spin" style={{animationDuration: '3s'}} />
          </div>
          
          <h1 className="hero-title text-6xl md:text-8xl font-bold mb-6 glow-text">
            Satya Novario
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Frontend Developer & UI/UX Designer
          </p>
          
          <div className="flex items-center justify-center gap-2 mb-12">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">Collecting digital experiences</span>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-500" />
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="card-gatcha interactive-element px-8 py-4 text-lg font-semibold">
            <div className="flex items-center gap-2 relative z-10">
              <Zap className="w-5 h-5" />
              View Collection
            </div>
          </button>
          
          <button className="border border-primary/30 px-8 py-4 text-lg font-semibold rounded-xl hover:border-primary/60 transition-all duration-300 hover:bg-primary/5">
            Contact Me
          </button>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default HeroSection;