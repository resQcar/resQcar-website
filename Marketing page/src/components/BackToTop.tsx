import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPercent(pct);
      setVisible(scrollTop > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollPercent / 100) * circumference;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`fixed bottom-8 right-8 z-50 group transition-all duration-500 ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      <span className="absolute inset-0 rounded-full bg-primary opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
      <span className="relative flex items-center justify-center w-14 h-14">
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          className="absolute inset-0 -rotate-90"
        >
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="none"
            strokeWidth="3"
            className="stroke-white/10"
          />
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="stroke-primary transition-all duration-200"
          />
        </svg>
        <span className="relative z-10 flex items-center justify-center w-9 h-9 rounded-full bg-charcoal border border-white/10 group-hover:bg-primary transition-all duration-300 shadow-lg">
          <ArrowUp className="h-4 w-4 text-primary group-hover:text-white group-hover:-translate-y-0.5 transition-all duration-300" />
        </span>
      </span>
    </button>
  );
};

export default BackToTop;
