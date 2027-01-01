function createStars(containerId, amount, minSize, maxSize) {

    const container = document.getElementById(containerId);

    for (let i = 0; i < amount; i++) {

        const star = document.createElement("div");

        const size = Math.random() * (maxSize - minSize) + minSize;

        star.className = "star";

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.setProperty(
            "--duration",
            (2 + Math.random() * 5) + "s"
        );

        star.style.setProperty(
            "--delay",
            (-Math.random() * 5) + "s"
        );

        container.appendChild(star);
    }
}

createStars("mainStarsFar", 110, 1, 2);
createStars("mainStarsNear", 45, 2, 3);

createStars("trailerStarsFar", 110, 1, 2);
createStars("trailerStarsNear", 45, 2, 3);

/* ESCENAS */

const scenes = [
    {
        title: "TODO COMIENZA...",
        text: "Un pequeño pollito necesita un hogar."
    },
    {
        title: "UNA NUEVA VIDA",
        text: "Cada decisión construye su historia."
    },
    {
        title: "CUIDALO.",
        text: "Alimentalo. Acompañalo. Hacelo crecer."
    },
    {
        title: "CADA PÍO IMPORTA.",
        text: "Tu pequeño compañero siempre te espera."
    },
    {
        title: "POLLUCKS",
        text: "SIEMPRE LISTO PARA UN PÍO."
    },
    {
        title: "MUY PRONTO...",
        text: "BIENVENIDO A POLLUCKS."
    }
];

/* POSICIONES DE PERSONAJES */

const positions = [
    [[3, 12], [80, 12], [5, 68], [80, 68]],
    [[80, 8], [3, 15], [80, 68], [3, 68]],
    [[5, 38], [80, 38], [8, 8], [77, 9]],
    [[80, 10], [5, 65], [78, 65], [5, 10]],
    [[5, 12], [80, 14], [5, 67], [80, 65]],
    [[78, 40], [5, 38], [78, 8], [5, 68]]
];

/* ANIMACIONES DE TEXTO */

const titleAnimations = [
    "anim1",
    "anim2",
    "anim3",
    "anim4",
    "anim5",
    "anim6"
];

const descriptionAnimations = [
    "desc1",
    "desc2",
    "desc3",
    "desc4",
    "desc5",
    "desc6"
];

const exitAnimations = [
    "exit1",
    "exit2",
    "exit3",
    "exit4",
    "exit5",
    "exit6"
];

/* MOVIMIENTO DE PERSONAJES */

function moveCharacters(container, index) {

    const characters = container.querySelectorAll(".character");

    characters.forEach((character, i) => {

        const pos = positions[index][i];

        character.style.left = pos[0] + "%";
        character.style.top = pos[1] + "%";

        const rotation = (index * 17 + i * 11) % 30 - 15;

        const scale = 0.88 + ((i % 3) * 0.09);

        character.style.transform =
            `translate3d(0,0,0) rotate(${rotation}deg) scale(${scale})`;

    });
}

/* POSICIONES INICIALES */

moveCharacters(document.getElementById("mainCharacters"), 0);
moveCharacters(document.getElementById("trailerCharacters"), 0);

/* INICIAR TRÁILER */

let trailerStarted = false;
let sceneIndex = 0;
let sceneTimer = null;

function startTrailer() {
    if (trailerStarted) return;

    trailerStarted = true;

    const music = document.getElementById("trailerMusic");
    const cinematic = document.getElementById("cinematic");
    const mainScene = document.getElementById("mainScene");

    music.currentTime = 0;

    music.play().catch(error => {
        console.error("No se pudo reproducir la música:", error);
    });

    mainScene.style.display = "none";
    cinematic.style.display = "flex";

    sceneIndex = 0;

    showScene();
}

/* MOSTRAR ESCENAS */

function showScene() {

    const title = document.getElementById("title");
    const text = document.getElementById("text");
    const progress = document.getElementById("progress");
    const flash = document.getElementById("flash");
    const characters = document.getElementById("trailerCharacters");

    if (sceneIndex >= scenes.length) {
        title.textContent = "POLLUCKS";
        text.textContent = "FIN DEL TRÁILER";

        title.className = "title anim6";
        text.className = "descriptionTrailer desc6";

        progress.style.width = "100%";

        return;
    }

    const index = sceneIndex;

    // SALIDA DE LOS TEXTOS ANTERIORES

    title.className = "title " + exitAnimations[index];
    text.className = "descriptionTrailer " + exitAnimations[index];

    // MOVIMIENTO DE PERSONAJES

    moveCharacters(characters, index);

    // DESTELLO

    flash.classList.remove("active");
    void flash.offsetWidth;
    flash.classList.add("active");

    const currentScene = scenes[index];

    // NUEVO TEXTO

    setTimeout(() => {
        title.textContent = currentScene.title;
        text.textContent = currentScene.text;

        title.className = "title " + titleAnimations[index];
        text.className = "descriptionTrailer " + descriptionAnimations[index];

        progress.style.width = ((index + 1) / scenes.length * 100) + "%";

        sceneIndex++;

        sceneTimer = setTimeout(showScene, 4200);

    }, 650);
}