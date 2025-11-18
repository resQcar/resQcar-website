import { Building2, Wrench, Award } from "lucide-react";

const partners = [
  {
    name: "Elite Auto Care",
    type: "Premium Garage",
    rating: 4.9,
    services: "Full Service, Repairs, Diagnostics",
  },
  {
    name: "Quick Fix Mechanics",
    type: "Mobile Service",
    rating: 4.8,
    services: "Emergency Repairs, Towing",
  },
  {
    name: "Master Auto Workshop",
    type: "Certified Garage",
    rating: 4.9,
    services: "All Vehicle Types, Parts",
  },
  {
    name: "Road Rescue Sri Lanka",
    type: "Tow Service",
    rating: 4.7,
    services: "24/7 Towing, Recovery",
  },
  {
    name: "Pro Mechanics Network",
    type: "Service Provider",
    rating: 4.8,
    services: "On-Site Repairs, Maintenance",
  },
  {
    name: "AutoCare Solutions",
    type: "Multi-Service",
    rating: 4.9,
    services: "Repairs, Parts, Fuel Delivery",
  },
];

const Partners = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Our Trusted <span className="text-primary">Partners</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Working with the best garages and mechanics across Sri Lanka
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-2 hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:rotate-6 transition-all duration-300">
                <Building2 className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                {partner.name}
              </h3>
              
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm text-muted-foreground">{partner.type}</span>
                <span className="text-sm text-muted-foreground">•</span>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span className="text-sm font-semibold text-foreground">{partner.rating}</span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                {partner.services}
              </p>

              {/* Verified badge */}
              <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-green-600 rounded-full text-xs font-semibold">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Verified Partner
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
