import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import ProfileCard from "./ProfileCard";

const teamMembers = [
  {
    id: 1,
    name: "Hakim",
    role: "Full Stack Developer",
    image: "/team/1.jpg",
    bio: "React • Node • MongoDB • UI/UX",
  },
  {
    id: 2,
    name: "Amine",
    role: "Backend Engineer",
    image: "/team/2.jpg",
    bio: "Express • Security • APIs",
  },
  {
    id: 3,
    name: "Yasmine",
    role: "UI/UX Designer",
    image: "/team/3.jpg",
    bio: "Figma • Motion • Branding",
  },
  {
    id: 4,
    name: "Omar",
    role: "DevOps Engineer",
    image: "/team/4.jpg",
    bio: "Docker • CI/CD • Cloud",
  },
];

export default function TeamSection() {
  const [active, setActive] = useState(0);
  const containerRef = useRef(null);

  const next = () => setActive((p) => (p + 1) % teamMembers.length);
  const prev = () =>
    setActive((p) => (p - 1 + teamMembers.length) % teamMembers.length);

  useEffect(() => {
    gsap.to(containerRef.current.children, {
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.05,
    });
  }, [active]);

  return (
    <section className="py-24 bg-base-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-primary text-center mb-14 tracking-wide">
          Our Team
        </h2>

        <div className="relative flex items-center justify-center">
          <button
            onClick={prev}
            className="btn btn-circle btn-outline absolute left-0 z-20"
          >
            <ChevronLeft />
          </button>

          <div
            ref={containerRef}
            className="flex items-center justify-center gap-10 transition-all duration-700"
          >
            {teamMembers.map((member, i) => {
              const offset = i - active;
              const scale = offset === 0 ? 1 : 0.75;
              const blur = offset === 0 ? "0px" : "2px";
              const opacity = Math.abs(offset) > 2 ? 0 : 1;

              return (
                <div
                  key={member.id}
                  style={{
                    transform: `translateX(${offset * 260}px) scale(${scale})`,
                    filter: `blur(${blur})`,
                    opacity,
                    zIndex: 10 - Math.abs(offset),
                  }}
                  className="transition-all duration-700 will-change-transform"
                >
                  <ProfileCard member={member} />
                </div>
              );
            })}
          </div>

          <button
            onClick={next}
            className="btn btn-circle btn-outline absolute right-0 z-20"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
