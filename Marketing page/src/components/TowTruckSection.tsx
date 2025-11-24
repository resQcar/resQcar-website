import { Truck, Package, Fuel } from "lucide-react";
import { Button } from "@/components/ui/button";
import towTruck from "@/assets/tow-truck.png";

const services = [
  {
    icon: Truck,
    title: "Tow Truck Service",
    description: "Professional towing for all vehicle types, from cars to trucks",
    features: ["24/7 availability", "GPS tracking", "Insurance covered"],
    comingSoon: false,
  },
  {
    icon: Package,
    title: "Spare Parts Delivery",
    description: "Get the parts you need delivered to your location",
    features: ["Wide inventory", "Fast delivery", "Genuine parts"],
    comingSoon: true,
  },
  {
    icon: Fuel,
    title: "Emergency Fuel",
    description: "Run out of fuel? We'll bring it to you wherever you are",
    features: ["Quick response", "All fuel types", "Safe delivery"],
    comingSoon: true,
  },
];

const TowTruckSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Tow Truck & <span className="text-primary">Emergency Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Complete roadside assistance when you need it most
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Tow Truck Illustration */}
          <div className="relative animate-fade-in">
            <div className="relative w-full h-[500px] bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl flex items-center justify-center overflow-hidden">
              <img
                src={towTruck}
                alt="3D Tow Truck Illustration"
                className="w-4/5 h-4/5 object-contain transform hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute top-8 right-8 bg-card p-6 rounded-2xl shadow-hover">
                <Truck className="w-12 h-12 text-primary mb-2" />
                <div className="text-2xl font-bold text-foreground">Fast</div>
                <div className="text-sm text-muted-foreground">Towing</div>
              </div>
            </div>
          </div>

          {/* Services List */}
          <div className="space-y-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="relative group bg-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Coming Soon Badge */}
                {service.comingSoon && (
                  <div className="absolute top-4 right-4 bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full">
                    COMING SOON
                  </div>
                )}

                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA (disabled since app not needed now) */}
        {/* <div className="text-center bg-gradient-to-r from-primary to-accent rounded-3xl p-12 text-white">
          <h3 className="text-3xl lg:text-4xl font-bold mb-4">
            Need Emergency Assistance?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Download the app now and get help in minutes
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl">
            Get the App Now
          </Button>
        </div> */}
      </div>
    </section>
  );
};

export default TowTruckSection;
