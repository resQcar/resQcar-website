import { Linkedin, Github } from "lucide-react";
import imanjith from "@/assets/Team/imanjith.png";
import shehan from "@/assets/Team/shehan.jpg";
import shevon from "@/assets/Team/shevon.png";
import nicol from "@/assets/Team/nicol.jpeg";
import supuni from "@/assets/Team/supuni.jpg";
import devindi from "@/assets/Team/devindi.jpeg";


const teamMembers = [
  {
    name: "Imanjith Waniganayaka",
    role: "Project Lead & Backend Developer",
    image: imanjith,
    linkedin: "https://www.linkedin.com/in/imanjith-waniganayaka",
    github: "https://github.com/ImanjithWaniganayaka",
  },
  {
    name: "Shehan Joel",
    role: "Frontend Developer & UI/UX",
    image: shehan,
    linkedin: "https://www.linkedin.com/in/shehan-joel/",
    github: "https://github.com/Shehan-j",
  },
  {
    name: "Shevon Tharaka",
    role: "Mobile App Developer",
    image: shevon,
    linkedin: "https://www.linkedin.com/in/shevon-tharaka-92989b267/",
    github: "#",
  },
  {
    name: "Sharinda Nicol",
    role: "Database & API Architect",
    image: nicol,
    linkedin: "https://www.linkedin.com/in/nicol-fernando-ba7876328/",
    github: "https://github.com/sharindanic",
  },
  {
    name: "Supuni Jayarathna",
    role: "QA & Testing Lead",
    image: supuni,
    linkedin: "https://www.linkedin.com/in/supuni-kaushalya-9140a12a6/",
    github: "https://github.com/supuni2006",
  },
  {
    name: "Devindi Rathuge",
    role: "DevOps & Deployment",
    image: devindi,
    linkedin: "https://www.linkedin.com/in/devindi-rathuge/",
    github: "https://github.com/rathugedn",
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
              {/* Avatar Image */}
              <div className="relative inline-block mb-6">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-primary to-accent group-hover:scale-110 transition-transform duration-300 shadow-lg ring-4 ring-background">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-card" />
              </div>

              <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-muted-foreground mb-6">{member.role}</p>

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
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4 text-foreground">SDGP Project - 2025</h3>
            <p className="text-muted-foreground leading-relaxed">
              This project was developed as part of the Software Development Group Project (SDGP)
              at IIT. Our goal was to create a comprehensive solution for vehicle assistance
              in Sri Lanka, connecting vehicle owners with trusted mechanics and service providers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
