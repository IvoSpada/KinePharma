import { Heart, Shield, Stethoscope, Activity, Users, Clock } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Atención Personalizada",
      description: "Programas de rehabilitación diseñados específicamente para tu condición, objetivos de recuperación y necesidades de estilo de vida."
    },
    {
      icon: Stethoscope,
      title: "Equipo Médico Experto",
      description: "Equipo multidisciplinario de kinesiólogos, farmacéuticos e ingenieros en sistemas trabajando juntos para tu recuperación."
    },
    {
      icon: Activity,
      title: "Seguimiento Digital",
      description: "Herramientas avanzadas de monitoreo e integración de dispositivos wearables para seguir tu progreso en tiempo real."
    },
    {
      icon: Shield,
      title: "Orientación Segura de Medicamentos",
      description: "Asesoramiento farmacéutico profesional que garantiza el uso seguro de medicamentos y evita interacciones peligrosas."
    },
    {
      icon: Users,
      title: "Apoyo Comunitario",
      description: "Conectate con otros pacientes y profesionales de la salud en nuestra plataforma comunitaria de apoyo."
    },
    {
      icon: Clock,
      title: "Accesibilidad 24/7",
      description: "Accedé a tus planes de rehabilitación, seguí el progreso y obtené apoyo cuando lo necesites, desde cualquier lugar."
    }
  ];

  return (
    <section className="section-padding bg-accent-light/30">
      <div className="container-healthcare">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            ¿Por Qué Elegir Rehab+Care?
          </h2>
          <p className="subtitle-text max-w-3xl mx-auto">
            Experimentá atención de rehabilitación integral que combina lo mejor de la fisioterapia, 
            experiencia farmacéutica y tecnología de vanguardia para resultados óptimos de recuperación.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="card-healthcare group hover:scale-105 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="inline-flex p-3 rounded-lg bg-gradient-primary text-white">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;