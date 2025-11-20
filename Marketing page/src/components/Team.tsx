import { Linkedin, Mail } from "lucide-react";

const teamMembers = [
  {
    name: "Imanjith Waniganayaka",
    role: "Project Lead & Backend Developer",
    avatar: "IW",
    linkedin: "www.linkedin.com/in/imanjith-waniganayaka",
  },
  {
    name: "Shehan Joel",
    role: "Frontend Developer & UI/UX",
    avatar: "SJ",
    linkedin: "https://www.linkedin.com/in/shehan-joel/",
  },
  {
    name: "Shevon Tharaka",
    role: "Mobile App Developer",
    avatar: "ST",
    linkedin: "https://www.linkedin.com/in/shevon-tharaka-92989b267/",
  },
  {
    name: "Sharinda Nicol",
    role: "Database & API Architect",
    avatar: "SN",
    linkedin: "#",
  },
  {
    name: "Supuni Jayarathna",
    role: "QA & Testing Lead",
    avatar: "SJ",
    linkedin: "#",
  },
  {
    name: "Devindi Rathuge",
    role: "DevOps & Deployment",
    avatar: "DR",
    linkedin: "#",
  },
];

const Team = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Meet Our <span className="text-primary">Team</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            SDGP project members who made this platform possible
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-3 text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Avatar */}
              <div className="relative inline-block mb-6">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-3xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {member.avatar}
                </div>
                {/* Online indicator */}
                <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-card" />
              </div>

              {/* Info */}
              <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-muted-foreground mb-6">
                {member.role}
              </p>

              {/* Social links */}
              <div className="flex gap-3 justify-center">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Project info */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              SDGP Project - 2024
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              This project was developed as part of the Software Development Group Project (SDGP) 
              at SLIIT. Our goal was to create a comprehensive solution for vehicle assistance 
              in Sri Lanka, connecting vehicle owners with trusted mechanics and service providers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
