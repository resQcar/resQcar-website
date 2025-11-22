import { Clock, BadgeCheck, MapPin, DollarSign, Smartphone } from "lucide-react";
import mechanicWorking from "@/assets/mechanic-working.png";

const benefits = [
  {
    icon: Clock,
    title: "Fast Response Time",
    description: "Average response time under 15 minutes in major cities",
  },
  {
    icon: BadgeCheck,
    title: "Verified Mechanics",
    description: "All service providers are thoroughly vetted and certified",
  },
  {
    icon: MapPin,
    title: "24/7 Availability",
    description: "Round-the-clock service across all major regions in Sri Lanka",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "No hidden charges, see all costs upfront before booking",
  },
  {
    icon: Smartphone,
    title: "Easy to Use",
    description: "Simple, intuitive app interface for hassle-free service requests",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-charcoal via-background to-charcoal-light relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: "1s" }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-slide-up-3d">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Why Choose <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Us</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're committed to providing the best vehicle assistance experience
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Illustration with 3D effect */}
          <div className="relative animate-slide-up-3d" style={{ perspective: "1000px" }}>
            <div className="relative w-full h-[500px] bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl flex items-center justify-center overflow-hidden backdrop-blur-xl border border-primary/20"
                 style={{ 
                   transformStyle: "preserve-3d",
                   boxShadow: "0 20px 60px hsl(217 91% 60% / 0.3)"
                 }}>
              <img 
                src={mechanicWorking} 
                alt="Mechanic Working on Vehicle" 
                className="w-4/5 h-4/5 object-cover rounded-3xl animate-float-3d"
                style={{ filter: "drop-shadow(0 0 30px hsl(217 91% 60% / 0.4))" }}
              />
              
              {/* Floating 3D stats */}
              <div className="absolute top-8 left-8 bg-card/90 backdrop-blur-xl p-6 rounded-2xl border border-primary/30 animate-float-3d"
                   style={{ 
                     animationDelay: "0.5s",
                     boxShadow: "0 15px 40px hsl(217 91% 60% / 0.4)"
                   }}>
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">98%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
              
              <div className="absolute bottom-8 right-8 bg-card/90 backdrop-blur-xl p-6 rounded-2xl border border-accent/30 animate-float-3d"
                   style={{ 
                     animationDelay: "1s",
                     boxShadow: "0 15px 40px hsl(200 100% 50% / 0.4)"
                   }}>
                <div className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">15min</div>
                <div className="text-sm text-muted-foreground">Avg Response</div>
              </div>
            </div>
          </div>

          {/* Right: Benefits list with 3D cards */}
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group flex gap-6 p-6 bg-card/50 backdrop-blur-xl rounded-2xl border border-primary/10 hover:border-primary/30 hover:shadow-hover transition-all duration-500 hover:-translate-x-4 hover:scale-105"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  boxShadow: "0 8px 32px hsl(217 91% 60% / 0.1)"
                }}
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary group-hover:to-accent group-hover:scale-125 group-hover:rotate-12 transition-all duration-500"
                       style={{ boxShadow: "0 8px 24px hsl(217 91% 60% / 0.2)" }}>
                    <benefit.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
