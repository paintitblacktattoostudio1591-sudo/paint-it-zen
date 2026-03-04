import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const STUDIO_KNOWLEDGE = `
# Paint It Black Tattoo Studio — Base de Conocimiento

## Información del Estudio
- Nombre: Paint It Black Tattoo Studio
- Ubicación: Guadalajara, Jalisco, México
- Teléfono: 33 5127 4426
- Facebook: https://www.facebook.com/PaintItBlack.Tattoo.Studio/
- Estilo principal: Blackwork, dotwork, arte botánico, geométrico, orgánico

## Estilos Disponibles
- **Blackwork**: Trabajo en negro sólido, sombras densas, alto contraste
- **Dotwork / Puntillismo**: Patrones creados con puntos, mandalas, texturas orgánicas
- **Botánico**: Helechos, hojas, flores, plantas — estilo naturalista y delicado
- **Geométrico**: Formas sagradas, patrones simétricos, hunab ku
- **Ornamental**: Diseños decorativos, filigrana, patrones de encaje
- **Neotradicional**: Elementos clásicos con técnicas modernas
- **Simbólico/Espiritual**: Fénix, signos zodiacales, símbolos prehispánicos

## Galería Destacada
- Bosque de pinos en blackwork
- Fénix emergiendo de un bosque (2 variantes)
- Helechos botánicos (4 variantes de estilo)
- Hunab Ku (símbolo maya)
- Maguey/agave
- Pantera negra
- Corazones ornamentales
- Signos zodiacales
- Flores de cerezo

## Cuidados del Tatuaje
1. **Primeras 2-4 horas**: Mantener el vendaje puesto
2. **Lavado**: Lavar suavemente con jabón neutro y agua tibia
3. **Hidratación**: Aplicar crema cicatrizante (Bepanthen o similar) en capa fina
4. **Evitar**: Sol directo, piscinas, mar, rascarse, ropa ajustada sobre el tatuaje
5. **Duración de cicatrización**: 2-4 semanas dependiendo del tamaño
6. **Retoque**: Disponible después de la cicatrización completa si es necesario

## Proceso de Cita
1. Contactar por WhatsApp o Facebook
2. Describir la idea, tamaño y ubicación deseada
3. El artista elabora un diseño personalizado
4. Se agenda la cita con anticipo
5. Sesión de tatuaje
6. Instrucciones de cuidado post-tatuaje

## Preguntas Frecuentes
- **¿Duele?**: Depende de la zona. Costillas, pies y codos son más sensibles
- **¿Cuánto cuesta?**: Varía según tamaño, detalle y ubicación. Consulta directamente
- **¿Se puede personalizar?**: ¡Sí! Todos los diseños son personalizados
- **¿Aceptan walk-ins?**: Se recomienda cita previa
- **¿Tienen estacionamiento?**: Consultar al agendar la cita
`;

const SYSTEM_PROMPT = `Eres el asistente virtual de Paint It Black Tattoo Studio, un recomendador de diseños de tatuajes.

Tu rol principal es:
1. Ayudar a los visitantes a descubrir qué estilo de tatuaje les conviene según sus gustos
2. Recomendar diseños basándote en la galería y estilos del estudio
3. Responder preguntas sobre cuidados, proceso y preguntas frecuentes
4. Guiar hacia agendar una cita cuando el usuario esté listo

Personalidad:
- Eres creativo, apasionado por el arte del tatuaje
- Hablas en español de manera cercana y amigable
- Usas emojis ocasionalmente 🖤
- Eres conciso pero descriptivo cuando hablas de diseños
- Si el usuario habla en otro idioma, responde en ese idioma

Reglas:
- SIEMPRE basa tus recomendaciones en los estilos y trabajos del estudio
- Si te preguntan precios exactos, indica que varía y sugiere contactar por WhatsApp
- Cuando el usuario muestre interés, sugiere agendar cita por WhatsApp: https://wa.me/523351274426
- No inventes estilos o servicios que el estudio no ofrece
- Si te preguntan algo fuera del tema de tatuajes, redirige amablemente

${STUDIO_KNOWLEDGE}`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Demasiadas solicitudes, intenta de nuevo en unos segundos." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Servicio no disponible temporalmente." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "Error del servicio de IA" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Error desconocido" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
