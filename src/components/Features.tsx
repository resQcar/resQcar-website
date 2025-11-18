import { MapPin, Zap, Truck, Package, Shield, CreditCard } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Real-Time Tracking",
    description: "Track your mechanic's location in real-time and get accurate ETA updates",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Instant Breakdown Support",
    description: "Get immediate assistance for vehicle breakdowns anywhere in Sri Lanka",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Truck,
    title: "Tow-Truck Booking",
    description: "Book reliable tow trucks when your vehicle needs to be transported",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Package,
    title: "Spare Parts & Fuel",
    description: "Request spare parts delivery or emergency fuel service on the go",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Shield,
    title: "Trusted Mechanics",
    description: "All mechanics are verified, rated, and background-checked for your safety",
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Multiple payment options with transparent pricing and digital receipts",
    gradient: "from-amber-500 to-orange-500",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Powerful <span className="text-primary">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need for seamless vehicle assistance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon with gradient */}
              <div className="relative">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Decorative corner */}
              <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
