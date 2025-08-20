import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Clock, Users } from "lucide-react";

const FeaturedPlans = () => {
  const plans = [
    {
      id: 1,
      title: "Recuperación de Lesiones Deportivas",
      description: "Programa integral de rehabilitación para atletas que se recuperan de lesiones relacionadas con el deporte.",
      duration: "8-12 semanas",
      difficulty: "Intermedio",
      rating: 4.9,
      participants: "2.500+",
      features: [
        "Protocolos de ejercicios personalizados",
        "Orientación nutricional y de suplementos",
        "Métricas de seguimiento del rendimiento",
        "Estrategias de prevención de lesiones"
      ],
      popular: true
    },
    {
      id: 2,
      title: "Rehabilitación Neurológica",
      description: "Programa especializado para ACV, lesiones cerebrales y recuperación de condiciones neurológicas.",
      duration: "12-24 semanas",
      difficulty: "Avanzado",
      rating: 4.8,
      participants: "1.200+",
      features: [
        "Ejercicios de rehabilitación cognitiva",
        "Recuperación de la función motora",
        "Terapia del habla y lenguaje",
        "Entrenamiento en tecnología adaptativa"
      ],
      popular: false
    },
    {
      id: 3,
      title: "Recuperación Postparto",
      description: "Programa suave e integral de recuperación para nuevas madres enfocado en el bienestar físico y mental.",
      duration: "6-10 semanas",
      difficulty: "Principiante",
      rating: 4.9,
      participants: "3.800+",
      features: [
        "Fortalecimiento del core",
        "Rehabilitación del suelo pélvico",
        "Apoyo para la salud mental",
        "Medicamentos seguros durante la lactancia"
      ],
      popular: false
    }
  ];

  return (
    <section className="section-padding">
      <div className="container-healthcare">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Programas de Rehabilitación Destacados
          </h2>
          <p className="subtitle-text max-w-3xl mx-auto">
            Descubrí nuestros programas de rehabilitación más populares y efectivos, diseñados por expertos 
            y confiados por miles de pacientes en todo el mundo.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="card-healthcare relative overflow-hidden group"
            >
              {plan.popular && (
                <Badge className="absolute top-4 right-4 bg-gradient-secondary text-white">
                  Más Popular
                </Badge>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {plan.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{plan.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{plan.participants}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-current text-yellow-500" />
                    <span>{plan.rating}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground">Características Principales:</h4>
                  <ul className="space-y-1">
                    {plan.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Difficulty badge */}
                <div className="flex justify-between items-center">
                  <Badge 
                    variant="outline"
                    className={
                      plan.difficulty === "Principiante" 
                        ? "border-secondary text-secondary" 
                        : plan.difficulty === "Intermedio"
                        ? "border-primary text-primary"
                        : "border-destructive text-destructive"
                    }
                  >
                    {plan.difficulty}
                  </Badge>
                </div>

                {/* CTA */}
                <Button className="w-full btn-outline group" asChild>
                  <Link to={`/plans`}>
                    Saber Más
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="btn-primary" asChild>
            <Link to="/plans">
              Ver Todos los Programas
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPlans;