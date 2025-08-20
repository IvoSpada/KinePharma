// src/pages/About.tsx
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Heart, Target, Users, Award, CheckCircle } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Atención centrada en el paciente",
      description: "Cada decisión que tomamos se enfoca en mejorar los resultados y la calidad de vida del paciente."
    },
    {
      icon: Target,
      title: "Práctica basada en evidencia",
      description: "Nuestros programas se basan en la investigación más reciente y metodologías clínicas comprobadas."
    },
    {
      icon: Users,
      title: "Enfoque colaborativo",
      description: "Creemos en el poder de equipos multidisciplinarios trabajando juntos."
    },
    {
      icon: Award,
      title: "Excelencia en la atención",
      description: "Nos esforzamos por alcanzar los más altos estándares en rehabilitación y soporte al paciente."
    }
  ];

  const team = [
    {
      name: "Dra. Sarah Martinez",
      role: "Fisioterapeuta Principal",
      credentials: "DPT, PhD",
      specialization: "Medicina Deportiva & Rehabilitación Neurológica",
      experience: "Más de 15 años",
      description: "La Dra. Martinez se especializa en recuperación de lesiones deportivas y rehabilitación neurológica, con amplia experiencia en clínica e investigación."
    },
    {
      name: "Dr. James Chen",
      role: "Farmacéutico Clínico",
      credentials: "PharmD, RPh",
      specialization: "Farmacología en Rehabilitación",
      experience: "Más de 12 años",
      description: "El Dr. Chen garantiza la gestión segura de medicamentos durante la rehabilitación, especializado en interacciones y optimización farmacológica."
    },
    {
      name: "Alex Thompson",
      role: "Ingeniero de Sistemas",
      credentials: "MS en Ingeniería, Certificado en Tecnología de Salud",
      specialization: "Soluciones de Salud Digital",
      experience: "Más de 10 años",
      description: "Alex lidera la integración tecnológica, desarrollando herramientas digitales y conectividad con dispositivos para el monitoreo de pacientes."
    }
  ];

  const achievements = [
    "Reconocidos por la Asociación Americana de Fisioterapia",
    "Ganadores del Premio a la Innovación en Salud 2023",
    "Certificados por el Instituto Nacional de Normas de Salud",
    "Socios de instituciones médicas líderes"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Sección Hero */}
        <section className="section-padding bg-gradient-hero">
          <div className="container-healthcare">
            <div className="text-center space-y-6 max-w-4xl mx-auto">
              <h1 className="hero-text">
                Sobre Rehab+Care
              </h1>
              <p className="subtitle-text">
                Revolucionamos la rehabilitación integrando la experiencia en fisioterapia, 
                orientación farmacéutica y tecnología de salud digital para crear experiencias 
                de recuperación personalizadas.
              </p>
            </div>
          </div>
        </section>

        {/* Misión & Visión */}
        <section className="section-padding">
          <div className="container-healthcare">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold text-foreground">Nuestra Misión</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Brindar atención integral y personalizada en rehabilitación, combinando la 
                    experiencia de fisioterapeutas, farmacéuticos y especialistas en tecnología para optimizar 
                    la recuperación y mejorar la calidad de vida de los pacientes.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold text-foreground">Nuestra Visión</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Ser la plataforma líder en atención de rehabilitación integrada, estableciendo 
                    nuevos estándares de programas centrados en el paciente, potenciados por tecnología y 
                    accesibles para todos.
                  </p>
                </div>

                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                      <span className="text-muted-foreground">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                {/* Imagen opcional del equipo */}
                {/* <img src={teamImage} alt="Equipo de salud" className="rounded-2xl shadow-card w-full h-[500px] object-cover" /> */}
              </div>
            </div>
          </div>
        </section>

        {/* Valores */}
        <section className="section-padding bg-muted/30">
          <div className="container-healthcare">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Nuestros Valores Fundamentales
              </h2>
              <p className="subtitle-text max-w-3xl mx-auto">
                Estos principios guían todo lo que hacemos y moldean nuestro enfoque en la atención al paciente.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="card-healthcare text-center">
                  <div className="space-y-4">
                    <div className="inline-flex p-4 rounded-full bg-gradient-primary text-white mx-auto">
                      <value.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Equipo */}
        <section className="section-padding">
          <div className="container-healthcare">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Conoce a Nuestro Equipo Experto
              </h2>
              <p className="subtitle-text max-w-3xl mx-auto">
                Nuestro equipo multidisciplinario combina décadas de experiencia en fisioterapia, 
                ciencias farmacéuticas e innovación en tecnología de salud.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="card-healthcare">
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                      <div className="space-y-2">
                        <Badge variant="outline" className="border-primary text-primary">{member.role}</Badge>
                        <p className="text-sm font-medium text-secondary">{member.credentials}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-foreground">Especialización:</p>
                        <p className="text-sm text-muted-foreground">{member.specialization}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Experiencia:</p>
                        <p className="text-sm text-muted-foreground">{member.experience}</p>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed">{member.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sección CTA */}
        <section className="section-padding bg-gradient-primary text-white">
          <div className="container-healthcare text-center">
            <div className="space-y-6 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold">
                ¿Listo para comenzar tu recuperación?
              </h2>
              <p className="text-lg opacity-90">
                Únete a miles de pacientes que han transformado su vida mediante nuestros 
                programas integrales de rehabilitación.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-healthcare bg-white text-primary hover:bg-white/90">
                  Comenzar Hoy
                </button>
                <button className="btn-healthcare border-2 border-white text-white hover:bg-white hover:text-primary">
                  Contactar al Equipo
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
