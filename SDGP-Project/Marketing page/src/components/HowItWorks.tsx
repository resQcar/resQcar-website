import { Search, UserCheck, Wrench, Star } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Request Help",
    description: "Submit your vehicle issue through the app with your location and problem details",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: UserCheck,
    title: "Nearest Mechanic Responds",
    description: "Our AI matches you with the closest verified mechanic or service provider",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: Wrench,
    title: "Receive Assistance",
    description: "Track your mechanic in real-time and get professional help on-site",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: Star,
    title: "Rate the Service",
    description: "Share your experience to help maintain quality standards",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get roadside assistance in four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-2 h-full">
                {/* Step number */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className={`${step.bgColor} ${step.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connecting line (except for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
