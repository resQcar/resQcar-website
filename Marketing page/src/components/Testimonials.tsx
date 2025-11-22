import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Saman Perera",
    role: "Business Owner",
    avatar: "SP",
    rating: 5,
    text: "Broke down on the highway at midnight. A mechanic arrived in 12 minutes! Professional service and fair pricing. This app is a lifesaver.",
  },
  {
    name: "Nisha Fernando",
    role: "Teacher",
    avatar: "NF",
    rating: 5,
    text: "I had a flat tire on my way to work. The mechanic was professional, quick, and the app made everything so easy. Highly recommend!",
  },
  {
    name: "Kasun Silva",
    role: "Entrepreneur",
    avatar: "KS",
    rating: 5,
    text: "Used the tow truck service when my car completely broke down. Arrived fast, handled with care, and very reasonable pricing. Will definitely use again.",
  },
  {
    name: "Amaya Rajapaksa",
    role: "Marketing Manager",
    avatar: "AR",
    rating: 5,
    text: "The spare parts delivery feature is brilliant! Got the part I needed delivered to my location within an hour. Super convenient and time-saving.",
  },
  {
    name: "Ruwan Bandara",
    role: "Taxi Driver",
    avatar: "RB",
    rating: 5,
    text: "As a professional driver, I need reliable assistance. This app has connected me with great mechanics who understand commercial vehicles. Excellent service!",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            What Our <span className="text-primary">Customers Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real stories from real people who trust us
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Main testimonial card */}
          <div className="relative bg-card rounded-3xl p-12 shadow-hover">
            {/* Quote icon */}
            <Quote className="absolute top-8 left-8 w-16 h-16 text-primary/10" />
            
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6 justify-center">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Testimonial text */}
              <p className="text-xl lg:text-2xl text-foreground text-center leading-relaxed mb-8 font-medium">
                "{testimonials[currentIndex].text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-xl">
                  {testimonials[currentIndex].avatar}
                </div>
                <div>
                  <div className="font-bold text-lg text-foreground">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-muted-foreground">
                    {testimonials[currentIndex].role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={previous}
              className="rounded-full w-12 h-12 hover:bg-primary hover:text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-primary w-8"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full w-12 h-12 hover:bg-primary hover:text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
