// Datos del equipo para «Colaborar» (los videos llegan por correo, con la palabra como asunto). Completalos antes de publicar.
export const CONFIG = {
  equipo: 'Equipo Appsign',
  whatsapp: '5492644474932',               // número del equipo para recibir aportes por WhatsApp (con código de país, sin + ni espacios)
  horario: { dias: [1, 2, 3, 4, 5], desde: 8, hasta: 19, zona: 'America/Argentina/San_Juan' },   // cuándo se reciben videos: lunes a viernes de 8 a 19 h (dias: 0 = domingo … 6 = sábado)
  email: 'appsignsoporte@gmail.com',      // ej.: 'colaborar@tudominio.com'
  lengua: 'LSA',     // lengua de señas de este vocabulario (LSA = Argentina). Otros países: LIBRAS, LSM…
  pais: 'AR',        // país (código de 2 letras)
  // Validación comunitaria (Supabase). Son datos PÚBLICOS por diseño (la clave «anon» solo puede sumar votos). NUNCA poner acá la clave de servicio.
  supabaseUrl: 'https://ehlxldyzeqtggdagnhbj.supabase.co',
  supabaseKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVobHhsZHl6ZXF0Z2dkYWduaGJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MzgxNjYsImV4cCI6MjExMjUxNDE2Nn0.zXunELittsmW3Nf0L14in71IvHbem31AuGNtG4aYlmI',   // clave pública «anon» (solo puede sumar votos y sugerencias)
  exigirCuenta: true, // con las cuentas activas: hace falta ingresar con Google para mandar videos y votar (poné false si querés que sean opcionales)
  cuentas: false,    // «Ingresar con Google»: ponelo en true recién cuando esté configurado en Supabase (ver GUIA-CUENTAS-GOOGLE.md)
};
