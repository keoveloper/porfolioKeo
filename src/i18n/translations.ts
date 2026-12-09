export type Lang = "es" | "en";

export const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      skills: "Tecnologías",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto"
    },
    hero: {
      greeting: "Hola, soy",
      description: "Creo sitios y aplicaciones para negocios y automatizo tareas repetitivas con Python.",
      ctaProjects: "Ver mis proyectos",
      ctaContact: "Disponible para trabajar",
      role: "Desarrollador web full stack en Querétaro"
    },
    about: {
      title: "Sobre Mí",
      cta: "Trabajemos juntos",
      intro: "Soy Diego Campos, desarrollador web en Querétaro. En GitHub me encuentras como keoveloper. Me gusta trabajar en los dos lados de una aplicación, desde lo que alguien ve en su pantalla hasta el código que responde cuando toca un botón.",
      background: "En Primera Estación, un bar flotante en Xidhí, ese botón sirve para compartir un recuerdo. Quien visita el bar puede subir una foto desde su celular y el equipo del lugar decide cuáles aparecen en la galería. Ese es el tipo de proyecto que disfruto construir.",
      today: "A veces también programo por pura curiosidad. ¿Podría un script jugar Flood-it con solo mirar el tablero? Con Python hice que reconociera los colores de una captura, eligiera la siguiente jugada e hiciera clic por su cuenta."
    },
    skills: {
      title: "Tecnologías",
      web: "Sitios web",
      app: "Aplicaciones web",
      scripts: "Automatización"
    },
    experience: {
      title: "Experiencia & Educación",
      subtitle: "Mi trayectoria profesional y formación académica",
      workTitle: "Experiencia Profesional",
      eduTitle: "Educación",
      achievements: "Logros principales:",
      cta: "Descargar CV",
      job0: {
        title: "Técnico en redes y soporte informático",
        period: "Junio 2023 – Mayo 2024",
        type: "Tiempo completo",
        ach0: "Escribí un script en Python para consultar datos de usuarios en Active Directory.",
        ach1: "Automaticé tareas de monitoreo con scripts de Bash."
      },
      edu0: {
        title: "Ingeniería en Sistemas Computacionales"
      }
    },
    projects: {
      title: "Mis Proyectos",
      subtitle: "Una selección de proyectos que demuestran mis habilidades y experiencia en desarrollo",
      all: "Todos",
      programs: "Programas",
      code: "Código",
      demo: "Ver Demo",
      viewMore: "Ver más proyectos",
      primera: "Aplicación para un bar flotante en Xidhí, Querétaro. Los visitantes suben sus fotos y el equipo del bar decide cuáles aparecen en la galería pública.",
      panel: "Ver panel de moderación con datos de ejemplo",
      replay: "Simulación de las jugadas a partir del tablero original.",
      moderation: "La API guarda cada foto como pendiente. Un panel de administración permite revisar las imágenes y aprobarlas antes de publicarlas.",
      painting: "Desarrollé una página para presentar los servicios de un negocio de pintura. Optimicé las imágenes para que los visitantes puedan ver su trabajo desde el celular.",
      flood: "Automaticé el juego Flood-it con Python. El programa reconoce los colores de un tablero de 12 × 12 a partir de una captura y ejecuta las jugadas con clics automáticos.",
      hotel: "Construí una galería para que los visitantes puedan explorar los apartamentos en Xidhí desde su teléfono o computadora.",
      portfolio: "Construí este portafolio con Astro. Incluye contenido en español e inglés y un formulario de contacto que envía mensajes con Resend."
    },
    contact: {
      title: "Contacto",
      subtitle: "¿Tienes un proyecto en mente? ¡Trabajemos juntos para hacerlo realidad!",
      heading: "¡Hablemos!",
      description: "Cuéntame qué necesitas construir o qué tarea quieres automatizar. También puedes escribirme sobre vacantes de desarrollo web.",
      phone: "Teléfono",
      location: "Ubicación",
      social: "Sígueme en:",
      formTitle: "Envíame un mensaje",
      labelName: "Nombre *",
      labelEmail: "Email *",
      labelSubject: "Asunto *",
      labelMessage: "Mensaje *",
      placeholderName: "Tu nombre",
      placeholderSubject: "¿En qué puedo ayudarte?",
      placeholderMessage: "Cuéntame sobre tu proyecto o idea...",
      submit: "Enviar Mensaje",
      success: "¡Mensaje enviado exitosamente! Te responderé pronto.",
      error: "Hubo un error al enviar el mensaje. Por favor intenta de nuevo.",
      footerDesc: "Desarrollo web y automatización con Python.",
      footerLinks: "Enlaces",
      footerContact: "Contacto"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Technologies",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact"
    },
    hero: {
      greeting: "Hi, I'm",
      description: "I build websites and applications for businesses and automate repetitive tasks with Python.",
      ctaProjects: "View my projects",
      ctaContact: "Available for work",
      role: "Full-stack web developer in Querétaro"
    },
    about: {
      title: "About Me",
      cta: "Let's work together",
      intro: "I’m Diego Campos, a web developer in Querétaro. On GitHub I go by keoveloper. I like working on both sides of an application, from what someone sees on their screen to the code that runs when they tap a button.",
      background: "At Primera Estación, a floating bar in Xidhí, that button lets someone share a memory. Visitors can upload a photo from their phone, and the staff choose which ones appear in the gallery. That’s the kind of project I enjoy building.",
      today: "Sometimes I code just because I’m curious. Could a script play Flood-it just by looking at the board? I used Python to read the colors from a screenshot, choose the next move and click on its own."
    },
    skills: {
      title: "Technologies",
      web: "Websites",
      app: "Web applications",
      scripts: "Automation"
    },
    experience: {
      title: "Experience & Education",
      subtitle: "My professional journey and academic background",
      workTitle: "Professional Experience",
      eduTitle: "Education",
      achievements: "Key achievements:",
      cta: "Download CV",
      job0: {
        title: "Network and IT support technician",
        period: "June 2023 – May 2024",
        type: "Full time",
        ach0: "I wrote a Python script to look up user data in Active Directory.",
        ach1: "I automated monitoring tasks with Bash scripts."
      },
      edu0: {
        title: "Computer Systems Engineering"
      }
    },
    projects: {
      title: "My Projects",
      subtitle: "A selection of projects that demonstrate my skills and experience in development",
      all: "All",
      programs: "Programs",
      code: "Code",
      demo: "View Demo",
      viewMore: "View more projects",
      primera: "An application for a floating bar in Xidhí, Querétaro. Visitors upload photos and the bar staff choose which ones appear in the public gallery.",
      panel: "View moderation panel with sample data",
      replay: "Move-by-move simulation from the original board.",
      moderation: "The API marks each new photo as pending. An admin panel lets staff review and approve images before publication.",
      painting: "I built a page to present a painting business’s services and optimized the images so visitors can browse its work on a phone.",
      flood: "I automated Flood-it with Python. The program reads the colors of a 12 × 12 board from a screenshot and plays the moves with automated clicks.",
      hotel: "I built a gallery so visitors can explore the apartments in Xidhí on their phone or computer.",
      portfolio: "I built this portfolio with Astro. It includes Spanish and English content and a contact form that sends messages with Resend."
    },
    contact: {
      title: "Contact",
      subtitle: "Have a project in mind? Let's work together to make it happen!",
      heading: "Let's talk!",
      description: "Tell me what you need to build or which task you want to automate. You can also reach out about web development roles.",
      phone: "Phone",
      location: "Location",
      social: "Follow me on:",
      formTitle: "Send me a message",
      labelName: "Name *",
      labelEmail: "Email *",
      labelSubject: "Subject *",
      labelMessage: "Message *",
      placeholderName: "Your name",
      placeholderSubject: "How can I help you?",
      placeholderMessage: "Tell me about your project or idea...",
      submit: "Send Message",
      success: "Message sent successfully! I'll get back to you soon.",
      error: "There was an error sending the message. Please try again.",
      footerDesc: "Web development and Python automation.",
      footerLinks: "Links",
      footerContact: "Contact"
    }
  }
} as const;
