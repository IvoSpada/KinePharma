// src/pages/Pharmacy.tsx
import { useState, KeyboardEvent } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Pharmacy = () => {
  const [inputText, setInputText] = useState<string>("");
  const [response, setResponse] = useState<string>("");

  const handleSend = async () => {
    if (!inputText.trim()) return;
    setResponse("Cargando...");

    try {
      const res = await fetch("http://localhost:3000/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: inputText }),
      });

      if (!res.ok) throw new Error(`Error HTTP ${res.status}`);

      const data = await res.json();

      const textResponse =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "Sin respuesta";

      setResponse(textResponse);
      setInputText("");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setResponse(`Error: ${err.message}`);
      } else {
        setResponse("Error desconocido");
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Función para convertir texto plano en HTML seguro con estilos
  const formatResponse = (text: string) => {
    if (!text) return "";

    // Escapar caracteres HTML
    const escapeHTML = (str: string) =>
      str.replace(/[&<>]/g, (tag) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
        }[tag] ?? tag)
      );

    const escaped = escapeHTML(text);

    // Formatear listas (líneas que comienzan con "* ")
    const lines = escaped.split("\n");
    let html = "";
    let inList = false;

    lines.forEach((line) => {
      if (line.startsWith("* ")) {
        if (!inList) {
          html += '<ul class="list-disc ml-6">';
          inList = true;
        }
        html += `<li>${line.replace(/^\* /, "")}</li>`;
      } else {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        // Formatear negritas con **texto**
        line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Formatear cursivas con *texto*
        line = line.replace(/\*(.*?)\*/g, '<em>$1</em>');
        if (line.trim() !== "") html += `<p>${line}</p>`;
      }
    });

    if (inList) html += "</ul>";
    return html;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="flex flex-col items-center justify-center py-16">
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Asesoramiento Farmacéutico con IA
          </h2>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe el medicamento, dosis o consulta"
            className="w-full h-24 p-2 border border-gray-300 rounded mb-4 resize-y"
          />

          <button
            onClick={handleSend}
            className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Enviar
          </button>

          <div
            className="mt-4 bg-gray-100 p-3 rounded whitespace-pre-wrap break-words"
            dangerouslySetInnerHTML={{ __html: formatResponse(response) }}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Pharmacy;
