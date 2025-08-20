// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

// Habilitar CORS para permitir fetch desde localhost:8080
app.use(cors({ origin: "http://localhost:8080" }));

app.use(express.json());
app.use(express.static("public"));

console.log("🔑 GEMINI_API_KEY loaded?", !!process.env.GEMINI_API_KEY);

const MODEL = "gemini-2.0-flash";
const BASE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const API_KEY = process.env.GEMINI_API_KEY;

app.post("/api/gemini", async (req, res) => {
  console.log("▶️  /api/gemini llamado");
  console.log("   Payload recibido:", req.body);

  const userPrompt = req.body.prompt || "<sin prompt>";
  const instruction = `
    Actúa como kinesiólogo y farmacéutico profesional.
    Responde de forma clara y concisa a la siguiente consulta:
    ${userPrompt}
    Devuelve **solo texto sin estilos, ni negrita, ni cursiva**, sin JSON.
  `;

  const bodyToSend = {
    contents: [{ parts: [{ text: instruction }] }],
  };

  try {
    const fetch = (await import("node-fetch")).default;
    const apiRes = await fetch(`${BASE_URL}?key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyToSend),
    });

    const rawText = await apiRes.text();
    console.log(`   Gemini respondió status=${apiRes.status}`);
    console.log("   Cuerpo crudo (primeros 200 chars):", rawText.slice(0, 200) + "...");

    if (!apiRes.ok) {
      return res.status(apiRes.status).send(`Gemini API error ${apiRes.status}: ${rawText}`);
    }

    // Devolvemos directamente como texto
    res.type("text/plain").send(rawText);
  } catch (err) {
    console.error("🔥 Excepción en /api/gemini:", err);
    res.status(500).send(`Error: ${err.message}`);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));