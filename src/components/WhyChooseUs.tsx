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
    <section className="py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're committed to providing the best vehicle assistance experience
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Illustration */}
          <div className="relative animate-fade-in">
            <div className="relative w-full h-[500px] bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl flex items-center justify-center overflow-hidden">
              <img 
                src={mechanicWorking} 
                alt="Mechanic Working on Vehicle" 
                className="w-4/5 h-4/5 object-cover rounded-3xl"
              />
              
              {/* Floating stats */}
              <div className="absolute top-8 left-8 bg-card p-4 rounded-xl shadow-card animate-bounce">
                <div className="text-3xl font-bold text-primary">98%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
              
              <div className="absolute bottom-8 right-8 bg-card p-4 rounded-xl shadow-card animate-bounce delay-500">
                <div className="text-3xl font-bold text-primary">15min</div>
                <div className="text-sm text-muted-foreground">Avg Response</div>
              </div>
            </div>
          </div>

          {/* Right: Benefits list */}
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group flex gap-6 p-6 bg-card rounded-2xl shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-x-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <benefit.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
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
