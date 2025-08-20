// src/pages/Blog.tsx
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const posts = [
  {
    title: "Cómo mejorar tu recuperación física",
    date: "2025-08-20",
    text: "La recuperación física efectiva combina ejercicios dirigidos, descanso adecuado y seguimiento profesional. Implementar rutinas personalizadas según la lesión o condición ayuda a acelerar la recuperación, reducir el dolor y prevenir recaídas, optimizando la movilidad y fuerza del paciente."
  },
  {
    title: "Los beneficios de la farmacología personalizada",
    date: "2025-08-18",
    text: "La farmacología personalizada permite adaptar tratamientos según las necesidades de cada paciente, considerando factores como edad, peso, genética y otras medicaciones. Esto aumenta la eficacia de los fármacos, reduce efectos secundarios y mejora los resultados de la rehabilitación y el bienestar general."
  },
  {
    title: "Tecnología en la rehabilitación moderna",
    date: "2025-08-15",
    text: "El uso de tecnología avanzada, como dispositivos wearables, aplicaciones de seguimiento y realidad virtual, optimiza los programas de rehabilitación. Permite monitorear el progreso, ajustar ejercicios en tiempo real y motivar al paciente, mejorando la adherencia y los resultados del tratamiento."
  }
];


const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto py-16 px-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-12">Blog</h1>
        <div className="space-y-8">
          {posts.map((post) => (
            <div key={post.title} className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
              <p className="text-sm text-muted-foreground mb-4">{post.date}</p>
              <p className="text-gray-700">{post.text}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
