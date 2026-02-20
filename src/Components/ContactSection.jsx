import { useState, useRef, useEffect } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const [formData, setFormData] = useState({ email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const formRef = useRef(null);
  const mapRef = useRef(null);

  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_email: formData.email,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY,
      );

      setSubmitStatus("success");
      setFormData({ email: "", message: "" });
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (err) {
      console.error(err);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current?.children || [], {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.9,
      });

      gsap.from(formRef.current, {
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 75%",
        },
        opacity: 0,
        x: -60,
        duration: 1,
      });

      gsap.from(mapRef.current, {
        scrollTrigger: {
          trigger: mapRef.current,
          start: "top 75%",
        },
        opacity: 0,
        x: 60,
        duration: 1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-primary-50">
            Get In{" "}
            <span className="ml-3 bg-primary-gradient bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-primary-50/70 leading-relaxed">
            Interested in partnering with CYBERNEXUS? We welcome collaborations
            with companies and organizations looking to support tech innovation
            and student development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <div
            ref={formRef}
            className="bg-gradient-to-b from-[#2f2208] to-[#1c1303] border border-primary-500/30 rounded-3xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-semibold text-primary-50 mb-6">
              Send us a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2 text-sm text-primary-50/80">
                  Your Email
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-500/80" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-primary-500/30 text-primary-50 placeholder:text-primary-50/40 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm text-primary-50/80">
                  Your Message
                </label>

                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Your message..."
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-primary-500/30 text-primary-50 placeholder:text-primary-50/40 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-primary-gradient text-black font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all duration-300 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <Send className="w-5 h-5" />
                )}
                Send Message
              </button>

              {submitStatus === "success" && (
                <div className="text-green-400 text-sm">
                  ✓ Message sent successfully!
                </div>
              )}

              {submitStatus === "error" && (
                <div className="text-red-400 text-sm">
                  ✗ Something went wrong. Try again.
                </div>
              )}
            </form>
          </div>

          {/* Map */}
          <div
            ref={mapRef}
            className="bg-gradient-to-b from-[#2f2208] to-[#1c1303] border border-primary-500/30 rounded-3xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-semibold text-primary-50 mb-6">
              Our Location
            </h3>

            <div className="flex gap-3 text-primary-50/80 mb-5">
              <MapPin className="w-5 h-5 text-primary-500" />
              <div>
                <p className="font-semibold text-primary-50">
                  Dar Thakafa                </p>
                <p>L'hoberge</p>
                <p>Tiaret, Algeria</p>
              </div>
            </div>

            <div className="w-full h-[360px] rounded-xl overflow-hidden border border-primary-500/30">
              <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4560.689759535792!2d1.3228307138216335!3d35.35618316270576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1286d1b4fbfa053b%3A0xfabb2486323b18!2sMaison%20de%20la%20Culture!5e0!3m2!1sfr!2sdz!4v1771603447379!5m2!1sfr!2sdz"  width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
