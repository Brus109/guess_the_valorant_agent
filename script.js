const agents = [
    "Astra.webp",
    "Breach.webp",
    "Brimstone.webp",
    "chamber.png",
    "Clove.webp",
    "Cypher.webp",
    "Deadlock.webp",
    "Fade.webp",
    "gekko.png",
    "Harbor.webp",
    "Iso.webp",
    "Jett.webp",
    "KAYO.webp",
    "Killjoy.webp",
    "Miks.webp",
    "neon.webp",
    "Omen.webp",
    "Phoenix.webp",
    "Raze.webp",
    "Reyna.webp",
    "sage.png",
    "Skye.webp",
    "Sova.webp",
    "Tejo.webp",
    "Veto.webp",
    "Viper.webp",
    "Vyse.webp",
    "Waylay.webp",
    "yoru.webp"
];

const catalog = document.getElementById("catalog");

agents.forEach(file => {
    const agentName = file.split(".")[0];
    const div = document.createElement("div");
    div.classList.add("agent");

    const inner = document.createElement("div");
    inner.classList.add("inner");

    const img = document.createElement("img");
    img.src = `assets/${file}`;
    img.alt = agentName;

    const nameDiv = document.createElement("div");
    nameDiv.classList.add("name");
    nameDiv.textContent = agentName;

    inner.appendChild(img);
    inner.appendChild(nameDiv);
    div.appendChild(inner);
    catalog.appendChild(div);
});

catalog.addEventListener("click", e => {
    const inner = e.target.closest(".inner");
    if (inner) {
        inner.classList.add("flick");
        inner.classList.toggle("grey");

        inner.addEventListener("animationend", () => {
            inner.classList.remove("flick");
        }, { once: true });
    }
});

const secret = document.getElementById("secret");
const agentPopup = document.getElementById("agentPopup");
const agentList = document.getElementById("agentList");
const closePopup = document.getElementById("closePopup");

agents.forEach(file => {
    const agentName = file.split(".")[0];
    const li = document.createElement("li");

    const img = document.createElement("img");
    img.src = `assets/${file}`;
    img.alt = agentName;
    img.style.width = "30px";
    img.style.height = "auto";
    img.style.marginRight = "8px";
    img.style.verticalAlign = "middle";

    li.appendChild(img);
    li.appendChild(document.createTextNode(agentName));

    li.addEventListener("click", () => {
        showAgent(file);
        agentPopup.classList.add("hidden");
    });

    agentList.appendChild(li);
});

document.getElementById("randomBtn").addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * agents.length);
    const randomAgent = agents[randomIndex];
    showAgent(randomAgent);
});

document.getElementById("chooseBtn").addEventListener("click", () => {
    agentPopup.classList.toggle("hidden");
});

document.getElementById("resetBtn").addEventListener("click", () => {
    document.querySelectorAll(".inner").forEach(inner => {
        inner.classList.remove("grey");
    });
});

closePopup.addEventListener("click", () => {
    agentPopup.classList.add("hidden");
});

function showAgent(file) {
    const agentName = file.split(".")[0];
    const img = document.getElementById("agentImage");
    const nameDiv = document.getElementById("agentName");

    img.src = `assets/${file}`;
    img.alt = agentName;
    nameDiv.textContent = `Your secret agent is: ${agentName}`;
}