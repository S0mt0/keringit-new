import { useEffect, useState } from "react";

const ParallaxBackground = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 max-w-full w-full">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
            hsl(217 91% 45% / 0.15) 0%, 
            hsl(280 85% 60% / 0.1) 30%, 
            transparent 70%)`,
          transform: `translateY(${scrollY * 0.1}px)`,
        }}
      />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0">
        {/* Large primary circle */}
        <div
          className="absolute w-96 h-96 rounded-full blur-3xl animate-float"
          style={{
            background:
              "radial-gradient(circle, hsl(217 91% 45% / 0.1), transparent 70%)",
            top: "10%",
            left: "20%",
            transform: `translate(${mousePosition.x * 0.02}px, ${
              mousePosition.y * 0.02
            }px) translateY(${scrollY * 0.05}px)`,
          }}
        />

        {/* Medium accent circle */}
        <div
          className="absolute w-64 h-64 rounded-full blur-2xl animate-float"
          style={{
            background:
              "radial-gradient(circle, hsl(280 85% 60% / 0.12), transparent 70%)",
            top: "60%",
            right: "15%",
            animationDelay: "-2s",
            transform: `translate(${-mousePosition.x * 0.03}px, ${
              -mousePosition.y * 0.03
            }px) translateY(${scrollY * 0.08}px)`,
          }}
        />

        {/* Small floating elements */}
        <div
          className="absolute w-32 h-32 rounded-full blur-xl animate-bounce-gentle"
          style={{
            background:
              "radial-gradient(circle, hsl(217 91% 45% / 0.08), transparent 70%)",
            top: "80%",
            left: "10%",
            animationDelay: "-1s",
            transform: `translate(${mousePosition.x * 0.01}px, ${
              mousePosition.y * 0.01
            }px) translateY(${scrollY * 0.03}px)`,
          }}
        />

        <div
          className="absolute w-48 h-48 rounded-full blur-2xl animate-float"
          style={{
            background:
              "radial-gradient(circle, hsl(280 85% 60% / 0.06), transparent 70%)",
            top: "30%",
            right: "30%",
            animationDelay: "-3s",
            transform: `translate(${mousePosition.x * 0.015}px, ${
              mousePosition.y * 0.015
            }px) translateY(${scrollY * 0.06}px)`,
          }}
        />
      </div>

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(hsl(217 91% 45%) 1px, transparent 1px), 
                           linear-gradient(90deg, hsl(217 91% 45%) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
          transform: `translateY(${scrollY * 0.02}px) translateX(${
            mousePosition.x * 0.01
          }px)`,
        }}
      />

      {/* Subtle sparkle effects */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full animate-pulse"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 12}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${2 + i * 0.3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ParallaxBackground;
