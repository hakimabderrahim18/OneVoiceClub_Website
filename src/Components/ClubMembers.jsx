import { Github, Linkedin, Mail } from "lucide-react";

const members = [
  {
    id: 1,
    name: "Hakim Ait Abderrahim",
    role: "Full Stack Developer",
    image: "https://i.pravatar.cc/300?img=1",
    github: "#",
    linkedin: "#",
    email: "mailto:test@mail.com",
  },
  {
    id: 2,
    name: "Sara Benali",
    role: "UI / UX Designer",
    image: "https://i.pravatar.cc/300?img=2",
    github: "#",
    linkedin: "#",
    email: "mailto:test@mail.com",
  },
  {
    id: 3,
    name: "Yacine Kaci",
    role: "Backend Engineer",
    image: "https://i.pravatar.cc/300?img=3",
    github: "#",
    linkedin: "#",
    email: "mailto:test@mail.com",
  },
  {
    id: 4,
    name: "Lina Cherif",
    role: "Mobile Developer",
    image: "https://i.pravatar.cc/300?img=4",
    github: "#",
    linkedin: "#",
    email: "mailto:test@mail.com",
  },
];

export default function ClubMembers() {
  return (
    <section className="bg-surface py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-primary-50 mb-4">
          Our Club Members
        </h2>
        <p className="text-primary-50/70 max-w-xl mx-auto mb-14">
          Meet the passionate team behind our innovation and creativity.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {members.map((m) => (
            <div
              key={m.id}
              className="group relative rounded-2xl bg-[#2d2106] border border-primary-500/30 overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-primary-500/30"
            >
              <div className="overflow-hidden">
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold text-primary-50">
                  {m.name}
                </h3>
                <p className="text-primary-50/60 text-sm">{m.role}</p>

                <div className="flex justify-center gap-4 mt-4">
                  <a
                    href={m.github}
                    className="text-primary-50/60 hover:text-primary-50 transition"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={m.linkedin}
                    className="text-primary-50/60 hover:text-primary-50 transition"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={m.email}
                    className="text-primary-50/60 hover:text-primary-50 transition"
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>

              <div className="absolute inset-0 border border-transparent group-hover:border-primary-500/60 rounded-2xl transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
