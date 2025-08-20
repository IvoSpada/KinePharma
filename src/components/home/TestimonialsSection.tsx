import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Maratonista",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b242?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      content: "Después de mi lesión de LCA, pensé que mis días de correr habían terminado. El programa de recuperación de lesiones deportivas de Rehab+Care no solo me ayudó a volver, sino que me hizo más fuerte que antes. El enfoque personalizado y el seguimiento digital fueron revolucionarios.",
      program: "Recuperación de Lesiones Deportivas"
    },
    {
      name: "Miguel Chen",
      role: "Sobreviviente de ACV",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      content: "El programa de rehabilitación neurológica me ayudó a recuperar mi habla y funciones motoras después del ACV. La experiencia del equipo tanto en terapia como en manejo de medicamentos fue excepcional. Estaré eternamente agradecido.",
      program: "Rehabilitación Neurológica"
    },
    {
      name: "Emilia Rodríguez",
      role: "Mamá Primeriza",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      content: "El programa de recuperación postparto fue exactamente lo que necesitaba después de un parto difícil. Los ejercicios suaves, la orientación sobre medicamentos para la lactancia y el apoyo en salud mental me ayudaron a recuperarme completamente.",
      program: "Recuperación Postparto"
    }
  ];

  return (
    <section className="section-padding bg-muted/50">
      <div className="container-healthcare">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Lo Que Dicen Nuestros Pacientes
          </h2>
          <p className="subtitle-text max-w-3xl mx-auto">
            Historias reales de personas reales que han transformado sus vidas a través de nuestros 
            programas integrales de rehabilitación.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card-healthcare relative"
            >
              <div className="space-y-6">
                {/* Quote icon */}
                <Quote className="h-8 w-8 text-primary/20" />

                {/* Rating */}
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current text-yellow-500" />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="text-muted-foreground leading-relaxed">
                  "{testimonial.content}"
                </blockquote>

                {/* Program badge */}
                <div className="inline-block">
                  <span className="text-xs font-medium px-3 py-1 bg-primary/10 text-primary rounded-full">
                    {testimonial.program}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center space-x-4 pt-4 border-t border-border">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 pt-12 border-t border-border">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-primary">10.000+</p>
              <p className="text-sm text-muted-foreground">Pacientes Ayudados</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-secondary">95%</p>
              <p className="text-sm text-muted-foreground">Tasa de Éxito</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Profesionales de la Salud</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-secondary">4.9/5</p>
              <p className="text-sm text-muted-foreground">Calificación Promedio</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;