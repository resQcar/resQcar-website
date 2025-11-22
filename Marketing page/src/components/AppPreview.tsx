import { Button } from "@/components/ui/button";
import { Download, Apple, Smartphone } from "lucide-react";

const AppPreview = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Experience the <span className="text-primary">App</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Simple, powerful, and designed for Sri Lankan roads
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Phone mockups */}
          <div className="relative animate-fade-in">
            <div className="relative h-[600px] flex items-center justify-center">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 rounded-3xl blur-3xl" />
              
              {/* Main phone - iPhone 16 Pro Max */}
              <div className="relative z-10 w-[320px] h-[650px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3.5rem] shadow-2xl border-[3px] border-gray-700 overflow-hidden transform hover:scale-105 transition-transform duration-500">
                
                
                {/* Screen with slight bezel */}
                <div className="absolute inset-[3px] rounded-[3.2rem] overflow-hidden bg-black">
                  <img 
                    src="/src/assets/dashbord.png" 
                    alt="App Screenshot" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Action Button (left side) */}
                <div className="absolute left-0 top-[180px] w-[3px] h-[60px] bg-gray-700 rounded-r" />
                
                {/* Volume buttons (left side) */}
                <div className="absolute left-0 top-[240px] w-[3px] h-[35px] bg-gray-700 rounded-r" />
                <div className="absolute left-0 top-[285px] w-[3px] h-[35px] bg-gray-700 rounded-r" />
                
                {/* Power button (right side) */}
                <div className="absolute right-0 top-[240px] w-[3px] h-[70px] bg-gray-700 rounded-l" />
              </div>
              
              {/* Side phone 1 */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[270px] h-[550px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] shadow-xl border-[3px] border-gray-700 overflow-hidden opacity-40 -rotate-6 hover:opacity-60 transition-all duration-300">
               
                
                <div className="absolute inset-[3px] rounded-[2.8rem] overflow-hidden bg-black">
                  <img 
                    src="/src/assets/mechanics.png" 
                    alt="App Screenshot" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Side phone 2 */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[270px] h-[550px] bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] shadow-xl border-[3px] border-gray-700 overflow-hidden opacity-40 rotate-6 hover:opacity-60 transition-all duration-300">
    
                
                <div className="absolute inset-[3px] rounded-[2.8rem] overflow-hidden bg-black">
                  <img 
                    src="/src/assets/emergency-mode.png" 
                    alt="App Screenshot" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Features and download */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl lg:text-4xl font-bold text-foreground">
                Your complete vehicle assistance companion
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Access thousands of verified mechanics, book tow trucks, order spare parts, 
                and track everything in real-time. All from one beautiful, easy-to-use app.
              </p>
            </div>

            {/* Features list */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Real-time GPS tracking",
                "Instant notifications",
                "Multiple payment options",
                "Service history",
                "24/7 customer support",
                "Ratings & reviews",
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-card rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* Download buttons */}
            <div className="space-y-4 pt-6">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Download Now
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="group text-lg px-8 py-6 shadow-lg hover:shadow-xl">
                  <Smartphone className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  Google Play
                </Button>
                <Button size="lg" variant="outline" className="group text-lg px-8 py-6 border-2 hover:bg-foreground hover:text-background">
                  <Apple className="mr-2 h-5 w-5" />
                  App Store
                </Button>
              </div>
              
              <p className="text-sm text-muted-foreground pt-2">
                Available for Android and iOS • Free to download
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppPreview;