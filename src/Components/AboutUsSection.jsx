import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users, Lightbulb, Globe } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const aboutItems = [
  {
    id: 1,
    icon: Users,
    title: "Our Mission",
    description:
      "Empowering students and professionals to grow in tech, innovation, and creativity through hands-on workshops, mentorship, and community support.",
  },
  {
    id: 2,
    icon: Lightbulb,
    title: "Our Vision",
    description:
      "To be a hub of innovation where knowledge meets collaboration, enabling ideas to transform into impactful projects.",
  },
  {
    id: 3,
    icon: Globe,
    title: "Global Community",
    description:
      "We connect with like-minded individuals and organizations worldwide, creating a vibrant and diverse network of talent.",
  },
];

export default function AboutUsSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-primary-50">
            About
            <span className="ml-3 bg-primary-gradient bg-clip-text text-transparent">
              Us
            </span>
          </h2>
          <p className="text-primary-50/70 max-w-2xl mx-auto mt-6">
            Learn more about our mission, vision, and the community we’re building.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={containerRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {aboutItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group bg-gradient-to-b from-[#2f2208] to-[#1c1303] border border-primary-500/30 rounded-3xl p-8 shadow-lg hover:shadow-primary-500/40 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary-500/15 text-primary-50 mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-semibold text-primary-50 mb-3">
                  {item.title}
                </h3>

                <p className="text-primary-50/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-primary-50/10 rounded-full blur-3xl"></div>
    </section>
  );
}
