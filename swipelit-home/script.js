const header = document.querySelector("[data-header]");
const card = document.querySelector("[data-card]");
const cardTitle = document.querySelector("[data-card-title]");
const cardCopy = document.querySelector("[data-card-copy]");
const score = document.querySelector("[data-score]");
const buttons = document.querySelectorAll("[data-swipe]");
const form = document.querySelector("[data-form]");
const formStatus = document.querySelector("[data-form-status]");

const fragments = [
  {
    title: "La ciudad encendio sus faroles antes de que llegara la noche.",
    copy: "Elena supo que algo iba mal cuando las sombras comenzaron a leer los nombres escritos en las puertas.",
    score: "82%"
  },
  {
    title: "Mateo prometio no volver al teatro, hasta que escucho su propia voz en escena.",
    copy: "La funcion llevaba diez años cancelada, pero cada butaca ocupada respiraba como si esperara una disculpa.",
    score: "74%"
  },
  {
    title: "Nadie en el pueblo recordaba el mar, aunque la sal seguia apareciendo en las ventanas.",
    copy: "Cuando Ines abrio el cuaderno de su abuela, todas las paginas estaban mojadas por dentro.",
    score: "88%"
  }
];

let fragmentIndex = 0;

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const showNextFragment = () => {
  fragmentIndex = (fragmentIndex + 1) % fragments.length;
  const next = fragments[fragmentIndex];

  card.classList.add("is-animating");

  window.setTimeout(() => {
    cardTitle.textContent = next.title;
    cardCopy.textContent = next.copy;
    score.textContent = next.score;
    card.classList.remove("is-animating");
  }, 180);
};

buttons.forEach((button) => {
  button.addEventListener("click", showNextFragment);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());
  const leads = JSON.parse(localStorage.getItem("swipelitLeads") || "[]");
  leads.push({ ...data, createdAt: new Date().toISOString() });
  localStorage.setItem("swipelitLeads", JSON.stringify(leads));

  form.reset();
  formStatus.textContent = "Listo. Guardamos tu solicitud para la beta de SwipeLit.";
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
