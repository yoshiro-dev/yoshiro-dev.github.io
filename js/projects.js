const FALLBACK_PROJECTS = [
    {
        title: "Alien Meteor",
        status: "Publicado en CurseForge",
        description: "Addon de Alien Evolution para Minecraft 1.20.1 Forge. Un meteorito cae cerca del jugador y entrega un reloj alienígena al azar.",
        technologies: ["Minecraft", "Forge", "KubeJS"],
        repoUrl: "",
        demoUrl: "https://www.curseforge.com/minecraft/mc-mods/alien-meteor"
    },
    {
        title: "Hardware Lab MX",
        description: "Suite web de diagnóstico de periféricos en tiempo real, mapeo de atajos e inspección USB/WebHID alojada en GitHub Pages.",
        technologies: ["HTML5", "CSS3", "JavaScript", "WebHID"],
        repoUrl: "https://github.com/yoshiro-dev",
        demoUrl: ""
    },
    {
        title: "Comparador de Streaming Sticks",
        description: "Comparador web local en HTML y Node.js para contrastar características y modelos de dispositivos de streaming.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Node.js"],
        repoUrl: "https://github.com/yoshiro-dev",
        demoUrl: ""
    }
];

function createProjectCard(project) {
    const article = document.createElement("article");
    article.className = "project-card";

    const header = document.createElement("div");
    header.className = "project-header";

    const folderIcon = document.createElement("i");
    folderIcon.className = "fa-regular fa-folder-open project-icon";

    const links = document.createElement("div");
    links.className = "project-links";

    if (project.repoUrl) {
        const repoLink = document.createElement("a");
        repoLink.href = project.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.setAttribute("aria-label", `Repositorio de ${project.title}`);
        repoLink.innerHTML = `<i class="fa-brands fa-github"></i>`;
        links.appendChild(repoLink);
    }

    if (project.demoUrl) {
        const demoLink = document.createElement("a");
        demoLink.href = project.demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.setAttribute("aria-label", `Demo de ${project.title}`);
        demoLink.innerHTML = `<i class="fa-solid fa-arrow-up-right-from-square"></i>`;
        links.appendChild(demoLink);
    }

    header.appendChild(folderIcon);
    header.appendChild(links);

    if (project.status) {
        const badge = document.createElement("span");
        badge.className = "project-status";
        badge.textContent = project.status;
        article.appendChild(header);
        article.appendChild(badge);
    } else {
        article.appendChild(header);
    }

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const techList = document.createElement("div");
    techList.className = "project-tech";

    (project.technologies || []).forEach((tech) => {
        const span = document.createElement("span");
        span.textContent = tech;
        techList.appendChild(span);
    });

    article.appendChild(header);
    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(techList);

    return article;
}

async function loadProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    let projects = FALLBACK_PROJECTS;

    try {
        const response = await fetch("data/projects.json", { cache: "no-store" });
        if (response.ok) {
            const data = await response.json();
            if (Array.isArray(data) && data.length > 0) {
                projects = data;
            }
        }
    } catch (error) {
        console.warn("Usando proyectos de respaldo:", error);
    }

    container.innerHTML = "";
    projects.forEach((project) => {
        container.appendChild(createProjectCard(project));
    });
}

document.addEventListener("DOMContentLoaded", loadProjects);