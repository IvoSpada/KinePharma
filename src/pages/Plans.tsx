// src/pages/Plans.tsx
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Users, Star, ArrowRight, CheckCircle } from "lucide-react";

const Plans = () => {
  const rehabPlans = [
    {
      id: 1,
      title: "Recuperación de Lesiones Deportivas",
      description: "Programa integral de rehabilitación para atletas que se recuperan de lesiones deportivas, incluyendo desgarros de ligamento cruzado, distensiones musculares y lesiones articulares.",
      duration: "8-12 semanas",
      difficulty: "Intermedio",
      rating: 4.9,
      participants: "2.500+",
      price: "Consultar precio",
      features: [
        "Protocolos de ejercicio personalizados",
        "Patrones de movimiento específicos para deportes",
        "Guía de nutrición y suplementos",
        "Métricas de seguimiento de desempeño",
        "Estrategias de prevención de lesiones",
        "Evaluaciones de retorno al deporte"
      ],
      includes: [
        "Evaluación inicial y establecimiento de objetivos",
        "Evaluaciones semanales de progreso",
        "Acceso digital 24/7",
        "Chequeo de interacción de medicación",
        "Comunidad de apoyo entre pares"
      ],
      popular: true,
      category: "Medicina Deportiva"
    },
    {
      id: 2,
      title: "Rehabilitación Neurológica",
      description: "Programa especializado para sobrevivientes de ACV, pacientes con lesiones cerebrales y personas con condiciones neurológicas que buscan una recuperación integral.",
      duration: "12-24 semanas",
      difficulty: "Avanzado",
      rating: 4.8,
      participants: "1.200+",
      price: "Consultar precio",
      features: [
        "Ejercicios de rehabilitación cognitiva",
        "Protocolos de recuperación de función motora",
        "Terapia de habla y lenguaje",
        "Entrenamiento en tecnología adaptativa",
        "Programas educativos para cuidadores",
        "Intervenciones basadas en neuroplasticidad"
      ],
      includes: [
        "Evaluación por equipo multidisciplinario",
        "Protocolos de terapia personalizados",
        "Programas de ejercicio en casa",
        "Optimización de medicación",
        "Recursos de apoyo familiar"
      ],
      popular: false,
      category: "Neurología"
    },
    {
      id: 3,
      title: "Rehabilitación Respiratoria",
      description: "Programa basado en evidencia para personas con EPOC, asma, problemas respiratorios post-COVID y otras condiciones respiratorias.",
      duration: "6-12 semanas",
      difficulty: "Principiante a Intermedio",
      rating: 4.7,
      participants: "1.800+",
      price: "Consultar precio",
      features: [
        "Entrenamiento de técnicas de respiración",
        "Incremento de tolerancia al ejercicio",
        "Optimización de oxigenoterapia",
        "Técnicas de limpieza de vías respiratorias",
        "Métodos de conservación de energía",
        "Entrenamiento en el uso de inhaladores"
      ],
      includes: [
        "Evaluación de función pulmonar",
        "Planes de ejercicio personalizados",
        "Manejo de medicación",
        "Recursos educativos",
        "Monitoreo del progreso"
      ],
      popular: false,
      category: "Respiratoria"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    if (difficulty.includes("Principiante")) return "border-secondary text-secondary";
    if (difficulty.includes("Intermedio")) return "border-primary text-primary";
    return "border-destructive text-destructive";
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="section-padding bg-gradient-hero">
          <div className="container-healthcare">
            <div className="text-center space-y-6 max-w-4xl mx-auto">
              <h1 className="hero-text">
                Programas de Rehabilitación
              </h1>
              <p className="subtitle-text">
                Descubrí nuestra amplia gama de programas de rehabilitación basados en evidencia, 
                diseñados para cubrir necesidades y objetivos específicos de recuperación.
              </p>
            </div>
          </div>
        </section>

        {/* Programs Grid */}
        <section className="section-padding">
          <div className="container-healthcare">
            <div className="grid lg:grid-cols-2 gap-8">
              {rehabPlans.map((plan) => (
                <Card key={plan.id} className="card-healthcare p-0 overflow-hidden group">
                  <CardHeader className="relative">
                    {plan.popular && (
                      <Badge className="absolute top-4 right-4 bg-gradient-secondary text-white">
                        Más Popular
                      </Badge>
                    )}
                    <div className="space-y-2">
                      <Badge variant="outline" className="w-fit">
                        {plan.category}
                      </Badge>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {plan.title}
                      </CardTitle>
                      <CardDescription className="leading-relaxed">
                        {plan.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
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

                    {/* Key Features */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-foreground">Características Clave:</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {plan.features.slice(0, 4).map((feature, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <CheckCircle className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* What's Included */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-foreground">Incluye:</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {plan.includes.slice(0, 3).map((item, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom section */}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className={getDifficultyColor(plan.difficulty)}>
                          {plan.difficulty}
                        </Badge>
                        <span className="font-semibold text-foreground">{plan.price}</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <Button className="w-full btn-primary group">
                      Más información & Aplicar
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-gradient-primary text-white">
          <div className="container-healthcare text-center">
            <div className="space-y-6 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold">
                ¿No estás seguro de cuál programa es adecuado para vos?
              </h2>
              <p className="text-lg opacity-90">
                Nuestro equipo de expertos puede evaluar tus necesidades y recomendar el programa 
                de rehabilitación más adecuado para tu condición y objetivos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="btn-healthcare bg-white text-primary hover:bg-white/90">
                  Agendar Consulta
                </Button>
                <Button className="btn-healthcare border-2 border-white text-white hover:bg-white hover:text-primary">
                  Contactanos
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Plans;
