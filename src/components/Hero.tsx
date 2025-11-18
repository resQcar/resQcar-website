import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import heroMechanic from "@/assets/hero-mechanic.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-blue-light to-background">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm">
              🚗 Sri Lanka's #1 Vehicle Assistance Platform
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              <span className="text-foreground">Mechanic-On-Demand:</span>
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Help When Your Vehicle Needs It Most
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl">
              Connect instantly with trusted mechanics, garages, and tow trucks near you. 
              Get roadside assistance, spare parts, and fuel delivery at the tap of a button.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="group text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all">
                <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                Download App
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="group text-lg px-8 py-6 border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                Learn More
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <div className="text-3xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Verified Mechanics</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Availability</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">5000+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
            </div>
          </div>

          {/* Right content - Hero image placeholder */}
          <div className="relative animate-fade-in delay-300">
            <div className="relative w-full h-[600px] flex items-center justify-center">
              <img 
                src={heroMechanic} 
                alt="3D Mechanic and Vehicle Illustration" 
                className="w-full h-full object-contain animate-float"
              />
              
              {/* Floating elements */}
              <div className="absolute top-10 right-10 bg-card p-4 rounded-2xl shadow-card animate-bounce delay-500">
                <div className="text-2xl font-bold text-primary">Fast</div>
                <div className="text-sm text-muted-foreground">Response</div>
              </div>
              
              <div className="absolute bottom-20 left-10 bg-card p-4 rounded-2xl shadow-card animate-bounce delay-700">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .delay-300 { animation-delay: 300ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-700 { animation-delay: 700ms; }
        .delay-1000 { animation-delay: 1000ms; }
      `}</style>
    </section>
  );
};

export default Hero;
