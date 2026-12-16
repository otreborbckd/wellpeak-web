/* =====================================================================
   WELLPEAK · DATOS DEL SITIO
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que editar para cambiar los datos de
   contacto, las ligas de descarga y las redes sociales.

   - Escribe cada dato entre las comillas.
   - Si un dato se deja vacío (""), el sitio lo oculta automáticamente.
   - Después de guardar, sube este archivo al servidor (ver la guía).
   ===================================================================== */
window.WELLPEAK_CONFIG = {

  /* Datos de contacto */
  telefono:   "",        // Se deja vacío: el contacto es por WhatsApp
  correo:     "contacto@wellpeak.com.mx",
  whatsapp:   "525527360492", // Solo números con lada de país. Ejemplo: "5215512345678"
  direccion:  "",        // Ejemplo: "Ciudad de México, México"
  horario:    "",        // Ejemplo: "Lunes a viernes, 9:00 a 18:00 h"

  /* Mensaje que aparece al abrir WhatsApp */
  mensajeWhatsapp: "Hola WellPeak, me gustaría recibir información",

  /* Redes sociales (liga completa) */
  redes: {
    linkedin:  "https://www.linkedin.com/company/wellpeak/",
    facebook:  "https://www.facebook.com/wellpeakmexico",
    instagram: "https://www.instagram.com/wellpeak_mexico/",
    youtube:   ""
  },

  /* Materiales descargables (ligas públicas al bucket de S3).
     Ejemplo: "https://NOMBRE-DEL-BUCKET.s3.amazonaws.com/descargas/folleto-programas-pulse.pdf"
     Mientras estén vacías, la sección de descargas no se muestra. */
  descargas: {
    folleto:    "https://pulse-wellpeak-recursos.s3.amazonaws.com/descargas/folleto-programas-pulse.pdf",      // descargas/folleto-programas-pulse.pdf
    proceso:    "https://pulse-wellpeak-recursos.s3.amazonaws.com/descargas/proceso-wellpeak.pdf",      // descargas/proceso-wellpeak.pdf
    infografia: "https://pulse-wellpeak-recursos.s3.amazonaws.com/descargas/infografia-proceso-wellpeak.pdf",      // descargas/infografia-proceso-wellpeak.pdf
    /* Guía de 10 puntos (jornada-2027.html). Vacía = el botón de descarga se oculta.
       Cuando el PDF esté en S3, poner:
       "https://pulse-wellpeak-recursos.s3.amazonaws.com/descargas/guia-jornada-2027.pdf" */
    guia2027:   ""
  },

  /* Carrusel de campañas (debajo del menú de index.html).
     activa: false la apaga · inicio / fin: AAAA-MM-DD (vacío = sin límite).
     Si no hay ninguna campaña vigente, el carrusel no aparece. */
  campanasSegundos: 7,
  campanas: [
    {
      activa: true,
      inicio: "2026-12-15",          // AAAA-MM-DD (vacío = ya)
      fin: "2027-03-31",             // AAAA-MM-DD (vacío = sin fecha de fin)
      etiqueta: "Jornada 2027",
      titulo: "El 1 de enero la jornada baja a 46 horas.",
      acento: "¿Tus turnos ya caben?",
      texto: "Revisa tus turnos con nuestra calculadora gratuita y la guía práctica de 10 puntos.",
      boton: "Conoce más",
      enlace: "jornada-2027.html",
      imagen: "assets/img/fotos/servicio-diagnostico.jpg",
      alt: ""
    },
    {
      activa: true,
      inicio: "2026-12-15",
      fin: "2027-01-31",
      etiqueta: "Empresas Fundadoras 2027",
      titulo: "Arranca 2027 con tu equipo",
      acento: "en su mejor nivel.",
      texto: "10 lugares con beneficios especiales para las empresas que firmen antes del 31 de enero.",
      boton: "Quiero ser Empresa Fundadora",
      enlace: "empresas-fundadoras.html",
      imagen: "assets/img/fotos/servicio-conferencias.jpg",
      alt: ""
    },
    {
      activa: true,
      inicio: "",
      fin: "",
      etiqueta: "Cursos a la medida",
      titulo: "Diseñamos cursos",
      acento: "para tu empresa.",
      texto: "Programas específicos a partir de lo que tu equipo necesita, presenciales o en la app PULSE.",
      boton: "Platiquemos",
      enlace: "index.html?servicio=cursos-a-la-medida#contacto",
      imagen: "assets/img/fotos/servicio-pulse.jpg",
      alt: ""
    }
  ],

  /* Formulario de contacto: dirección del servicio en el servidor EC2 */
  formulario: {
    endpoint: "/api/contacto"
  }
};
