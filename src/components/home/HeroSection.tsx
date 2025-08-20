import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Play, CheckCircle } from "lucide-react";
// import heroImage from "@/assets/hero-healthcare.jpg";

const HeroSection = () => {
  const benefits = [
    "Programas de rehabilitación respaldados por expertos",
    "Orientación personalizada en medicamentos",
    "Herramientas digitales de seguimiento del progreso",
    "Equipo multidisciplinario de atención médica"
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 healthcare-gradient opacity-50"></div>
      
      <div className="relative container-healthcare section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="hero-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Tu Viaje Completo de Rehabilitación Comienza Aquí
              </h1>
              <p className="subtitle-text max-w-xl">
                Integración de fisioterapia experta, orientación farmacéutica y herramientas de seguimiento digital de vanguardia para atención de rehabilitación integral y personalizada.
              </p>
            </div>

            {/* Benefits list */}
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="btn-primary group" asChild>
                <Link to="/register">
                  Comenzá tu Recuperación
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" className="group" asChild>
                <Link to="/plans">
                  <Play className="mr-2 h-4 w-4" />
                  Explorá Programas
                </Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="pt-6 border-t border-border/50">
              <p className="text-sm text-muted-foreground">
                Confiado por <span className="font-semibold text-primary">10.000+</span> pacientes y{" "}
                <span className="font-semibold text-secondary">500+</span> profesionales de la salud
              </p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-hero">
              {/* <img
                src={heroImage}
                alt="Profesionales de la salud ayudando a pacientes con rehabilitación"
                className="w-full h-[600px] object-cover"
              /> */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating stats cards */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-lg shadow-card border border-border">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">95%</p>
                <p className="text-sm text-muted-foreground">Tasa de Éxito</p>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-card p-4 rounded-lg shadow-card border border-border">
              <div className="text-center">
                <p className="text-2xl font-bold text-secondary">24/7</p>
                <p className="text-sm text-muted-foreground">Soporte</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;