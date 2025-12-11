const textos = {
    es: {
        "nombre": "Alejandro Gonzalez",
        "perfil": "Desarrollador Web Front-End",
        "correo": "Correo: alejandro@example.com",
        "sobre-mi-titulo": "Sobre mí",
        "sobre-mi-texto": "Soy estudiante de Ingeniería en Tecnología de la Información, con interés en desarrollo web, diseño de interfaces y aplicaciones interactivas. Me apasiona aprender nuevas tecnologías y crear proyectos funcionales y estéticos.",
        "habilidades-titulo": "Habilidades Técnicas",
        "lenguajes": "Lenguajes",
        "frameworks": "Frameworks / Librerías",
        "herramientas": "Herramientas",
        "proyectos-titulo": "Proyectos",
        "proyecto1-titulo": "Proyecto Universidad",
        "proyecto1-desc": "Topología completa de la universidad en Cisco Packet Tracer",
        "proyecto1-tec": "Tecnologías: Cisco Packet Tracer, diseño de planos",
        "proyecto2-titulo": "Portafolio Web",
        "proyecto2-desc": "Portafolio personal responsivo con HTML, CSS y JS",
        "proyecto2-tec": "Tecnologías: HTML, CSS, JavaScript",
        "ver-proyecto": "Ver proyecto",
        "cv-titulo": "Currículum Vitae",
        "descargar-cv": "Descargar CV (PDF)",
        "certificaciones-titulo": "Certificaciones",
        "idiomas-titulo": "Idiomas"
    },
    en: {
        "nombre": "Alejandro Gonzalez",
        "perfil": "Front-End Web Developer",
        "correo": "Email: alejandro@example.com",
        "sobre-mi-titulo": "About Me",
        "sobre-mi-texto": "I am a student of Information Technology Engineering, interested in web development, interface design, and interactive applications. I am passionate about learning new technologies and creating functional and aesthetic projects.",
        "habilidades-titulo": "Technical Skills",
        "lenguajes": "Languages",
        "frameworks": "Frameworks / Libraries",
        "herramientas": "Tools",
        "proyectos-titulo": "Projects",
        "proyecto1-titulo": "University Project",
        "proyecto1-desc": "Complete university topology in Cisco Packet Tracer",
        "proyecto1-tec": "Technologies: Cisco Packet Tracer, plan design",
        "proyecto2-titulo": "Web Portfolio",
        "proyecto2-desc": "Responsive personal portfolio with HTML, CSS, and JS",
        "proyecto2-tec": "Technologies: HTML, CSS, JavaScript",
        "ver-proyecto": "View Project",
        "cv-titulo": "Curriculum Vitae",
        "descargar-cv": "Download CV (PDF)",
        "certificaciones-titulo": "Certifications",
        "idiomas-titulo": "Languages"
    },
    fr: {
        "nombre": "Alejandro Gonzalez",
        "perfil": "Développeur Web Front-End",
        "correo": "Email: alejandro@example.com",
        "sobre-mi-titulo": "À propos de moi",
        "sobre-mi-texto": "Je suis étudiant en ingénierie des technologies de l'information, intéressé par le développement web, le design d'interfaces et les applications interactives. Je suis passionné par l'apprentissage de nouvelles technologies et la création de projets fonctionnels et esthétiques.",
        "habilidades-titulo": "Compétences Techniques",
        "lenguajes": "Langages",
        "frameworks": "Frameworks / Bibliothèques",
        "herramientas": "Outils",
        "proyectos-titulo": "Projets",
        "proyecto1-titulo": "Projet Université",
        "proyecto1-desc": "Topologie complète de l'université dans Cisco Packet Tracer",
        "proyecto1-tec": "Technologies : Cisco Packet Tracer, conception de plans",
        "proyecto2-titulo": "Portfolio Web",
        "proyecto2-desc": "Portfolio personnel responsive avec HTML, CSS et JS",
        "proyecto2-tec": "Technologies : HTML, CSS, JavaScript",
        "ver-proyecto": "Voir le projet",
        "cv-titulo": "Curriculum Vitae",
        "descargar-cv": "Télécharger le CV (PDF)",
        "certificaciones-titulo": "Certifications",
        "idiomas-titulo": "Langues"
    }
};

function cambiarIdioma(idioma) {
    document.querySelectorAll("[data-lang]").forEach(elemento => {
        const key = elemento.getAttribute("data-lang");
        elemento.textContent = textos[idioma][key];
    });
}
function abrirModal(url) {
    const modal = document.getElementById("modal");
    const container = document.getElementById("modal-content-container");
    modal.style.display = "block";

    // Limpiar contenido previo
    container.innerHTML = '';

    const ext = url.split('.').pop().toLowerCase();

    if (ext === 'pdf') {
        const iframe = document.createElement('iframe');
        iframe.src = url;
        iframe.style.width = '100%';
        iframe.style.height = '90vh';
        iframe.style.border = 'none';
        container.appendChild(iframe);
    } else if (['jpg','jpeg','png','gif'].includes(ext)) {
        const img = document.createElement('img');
        img.src = url;
        img.style.width = '100%';
        img.style.height = '90vh';
        img.style.objectFit = 'contain';
        container.appendChild(img);
    } else {
        alert('Archivo no soportado');
    }
}

function cerrarModal() {
    const modal = document.getElementById("modal");
    const container = document.getElementById("modal-content-container");
    modal.style.display = 'none';
    container.innerHTML = '';
}
