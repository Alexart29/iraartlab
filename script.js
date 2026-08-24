const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

const projects = [
  {
    id: "lottery",
    title: "Лотерея напитков Crab & Cork",
    category: "Сайт для бренда",
    image: "4.png",
    shortDescription:
      "Интерактивная лотерея напитков, созданная для бренда Crab & Cork.",
    fullDescription:
      "Этот проект я сделала для бренда Crab & Cork. Мне было важно, чтобы сайт выглядел не как обычный розыгрыш, а как часть визуального мира бренда: понятный, яркий и с настроением.",
    technologies: "HTML, CSS, JavaScript, AI",
    buttonText: "Открыть проект",
    link: "#",
    featured: true
  },
  {
    id: "dont-press",
    title: "Игра «Не нажимай»",
    category: "Игра",
    image: "11.png",
    shortDescription:
      "Весёлая мини-игра, где кнопка пытается запутать игрока.",
    fullDescription:
      "В этой игре главная идея строится на интерактиве и юморе. Игроку хочется нажать кнопку, хотя сама игра постоянно говорит не делать этого.",
    technologies: "HTML, CSS, JavaScript",
    buttonText: "Играть",
    link: "https://alexart29.github.io/Don-t-press/",
    featured: true
  },
  {
    id: "programming",
    title: "Презентация «Языки программирования»",
    category: "Презентация",
    image: "2.png",
    shortDescription:
      "Презентация, которая объясняет сложную тему простыми блоками.",
    fullDescription:
      "Этот проект помог мне научиться объяснять большую тему понятно и красиво: не просто собрать информацию, а превратить её в удобную подачу.",
    technologies: "AI, дизайн, презентация",
    buttonText: "Смотреть презентацию",
    link: "#",
    featured: true
  },
  {
    id: "weather",
    title: "Комикс «Бог погоды»",
    category: "Комикс",
    image: "9.png",
    shortDescription:
      "Комикс на 7 страниц про героя, чей характер передаётся через погоду.",
    fullDescription:
      "Это не просто картинка, а целая история, где погода передаёт характер героя: спокойное небо, дождь, ветер и молнии помогают показать настроение.",
    technologies: "AI, сценарий, визуальная история",
    buttonText: "Смотреть комикс",
    link: "#",
    featured: false
  },
  {
    id: "room",
    title: "Игра «Создай свою комнату»",
    category: "Игра",
    image: "1.png",
    shortDescription:
      "Уютная мини-игра, где можно собрать свою комнату.",
    fullDescription:
      "Этот проект помог мне понять, что игра начинается не только с кода, но и с идеи: нужно придумать действие, настроение и визуальный стиль.",
    technologies: "HTML, CSS, JavaScript, AI",
    buttonText: "Играть",
    link: "#",
    featured: false
  },
  {
    id: "outfit",
    title: "Любовь, дети и что мне надеть",
    category: "Личный проект",
    image: "5.png",
    shortDescription:
      "Тёплый интерактивный проект, сделанный на годовщину родителей.",
    fullDescription:
      "Этот проект я сделала на годовщину родителей. Мне хотелось передать семейную историю, любовь, юмор и личный смысл через сайт.",
    technologies: "HTML, CSS, JavaScript, AI",
    buttonText: "Открыть проект",
    link: "#",
    featured: false
  },
  {
    id: "kitty",
    title: "Hello Kitty Clicker",
    category: "Игра",
    image: "6.png",
    shortDescription:
      "Милая кликер-игра в стилистике Hello Kitty.",
    fullDescription:
      "В этом проекте я работала с простой, но увлекательной механикой кликера и училась соединять визуальный стиль с игровой логикой.",
    technologies: "HTML, CSS, JavaScript",
    buttonText: "Играть",
    link: "#",
    featured: false
  },
  {
    id: "timer",
    title: "Таймер",
    category: "Сайт",
    image: "3.png",
    shortDescription:
      "Мини-сайт с обратным отсчётом до важного события.",
    fullDescription:
      "Этот проект помог мне понять, как простая функция может стать полноценной идеей для сайта, если добавить настроение, стиль и личный смысл.",
    technologies: "HTML, CSS, JavaScript",
    buttonText: "Открыть проект",
    link: "#",
    featured: false
  }
];

function createProjectCard(project) {
  return `
    <article class="project-card tilt-card">
      <img src="${project.image}" alt="${project.title}">
      <div class="project-content">
        <span class="project-tag">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.shortDescription}</p>
        <p class="project-tech">${project.technologies}</p>
        <button class="details-btn" data-project="${project.id}">
          ${project.buttonText}
        </button>
      </div>
    </article>
  `;
}

const featuredProjectsContainer = document.getElementById("featuredProjects");
const allProjectsContainer = document.getElementById("allProjects");

if (featuredProjectsContainer) {
  const featuredProjects = projects.filter((project) => project.featured);
  featuredProjectsContainer.innerHTML = featuredProjects
    .map(createProjectCard)
    .join("");
}

if (allProjectsContainer) {
  allProjectsContainer.innerHTML = projects.map(createProjectCard).join("");
}

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

document.addEventListener("click", (event) => {
  const button = event.target.closest(".details-btn");

  if (!button) return;

  const projectId = button.dataset.project;
  const project = projects.find((item) => item.id === projectId);

  if (!project || !modal) return;

  modalTitle.textContent = project.title;
  modalText.textContent = project.fullDescription;
  modalImage.src = project.image;
  modalImage.alt = project.title;

  modal.classList.add("active");
});

if (closeModal && modal) {
  closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("active");
    }
  });
}

const cursorLight = document.getElementById("cursorLight");

if (cursorLight) {
  document.addEventListener("mousemove", (event) => {
    cursorLight.style.left = `${event.clientX}px`;
    cursorLight.style.top = `${event.clientY}px`;
    cursorLight.style.opacity = "1";
  });

  document.addEventListener("mouseleave", () => {
    cursorLight.style.opacity = "0";
  });
}

function activateTiltCards() {
  const tiltCards = document.querySelectorAll(".tilt-card");

  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / -28;
      const rotateY = (x - centerX) / 28;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });
}

activateTiltCards();

const revealElements = document.querySelectorAll(".reveal");

function showOnScroll() {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 90) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
window.addEventListener("load", showOnScroll);