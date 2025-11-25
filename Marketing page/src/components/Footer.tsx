import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Mechanic-On-Demand
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Sri Lanka's premier vehicle assistance platform connecting you with trusted mechanics 24/7.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "https://web.facebook.com/profile.php?id=61584011527076" },
                { icon: Twitter, href: "#" },
                { icon: Instagram, href: "https://www.instagram.com/resqcar/?hl=en" },
                { icon: Linkedin, href: "https://www.linkedin.com/company/resqcar" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-all duration-300 hover:scale-110 group"
                >
                  <social.icon className="w-5 h-5 group-hover:animate-bounce" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Features", "How It Works", "Partners", "FAQ", "Team"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} className="text-gray-400 hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Our Services</h4>
            <ul className="space-y-3">
              {[
                "Emergency Breakdown",
                "Tow Truck Service",
                "Spare Parts Delivery",
                "Fuel Delivery",
                "Vehicle Diagnostics",
                "Routine Maintenance",
              ].map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300 hover:translate-x-1 inline-block">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <a href="mailto:support@mechanicondemand.lk" className="text-gray-400 hover:text-primary transition-colors duration-300">
                  resqcar.lk@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <a href="tel:+94112345678" className="text-gray-400 hover:text-primary transition-colors duration-300">
                  +94 11 234 5678
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  IIT, Colombo<br />
                  Sri Lanka
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} resQcar. All rights reserved. SDGP Project.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
