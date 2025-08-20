// src/pages/Contact.tsx
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";

const contacts = [
  {
    name: "Benjamin Herrero",
    image: "/assets/herrero.jpg",
    role: "Kinesiólogo",
    email: "herrerabenjamin.toto@gmail.com",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor."
  },
  {
    name: "Marco Taliente",
    image: "/assets/taliente.jpg",
    role: "Desarrollador",
    email: "marcotaliente123@gmail.com",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor."
  },
  {
    name: "Ivo Spada",
    image: "/assets/spada.jpg",
    role: "Farmacéutico",
    email: "ivospada03@gmail.com",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor."
  }
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto py-16 px-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-12">Contacto</h1>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-12">
          {contacts.map((person) => (
            <div key={person.name} className="flex flex-col items-center text-center">
              <a href={`mailto:${person.email}`} className="group">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-48 h-48 rounded-full object-cover mb-4 shadow-md group-hover:ring-4 group-hover:ring-blue-500 transition"
                />
                <h2 className="text-xl font-semibold group-hover:text-blue-600">{person.name}</h2>
              </a>
              <Badge variant="outline" className="border-primary text-primary mb-2">
                {person.role}
              </Badge>
              <p className="text-sm text-muted-foreground">{person.text}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
