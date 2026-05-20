document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // INICIO
    // =========================
    const btn = document.getElementById("startButton");

    if (btn) {
        btn.addEventListener("click", function () {
            document.querySelector(".hero").style.display = "none";
            document.querySelector(".memories-page").style.display = "flex";
        });
    }

    // Botón video
    const videoBtn = document.querySelector(".video-btn");

    if (videoBtn) {
        videoBtn.addEventListener("click", abrirVideo);
    }
});

// =========================
// CARTAS
// =========================
function abrirCarta(id) {
    document.getElementById(id).style.display = "flex";
}

function cerrarCarta(id) {
    document.getElementById(id).style.display = "none";
}

// =========================
// CARTA FINAL
// =========================
function mostrarCartaFinal() {
    document.getElementById("cartaFinal").style.display = "flex";
}

function cerrarCartaFinal() {
    document.getElementById("cartaFinal").style.display = "none";
}

// =========================
// VIDEO (ARREGLADO DEFINITIVO)
// =========================
function abrirVideo() {

    const modal = document.getElementById("videoCine");
    const musica = document.getElementById("bgMusic");
    const video = document.querySelector("#videoCine video");

    if (modal) {
        modal.style.display = "flex";
    }

    // 🔥 DETENER MÚSICA COMPLETAMENTE
    if (musica) {
        musica.pause();
        musica.currentTime = 0;
        musica.muted = true;
    }

    // 🎬 REPRODUCIR VIDEO
    if (video) {
        video.currentTime = 0;
        video.muted = false;
        video.play().catch(() => {});
    }
}

// =========================
// CERRAR VIDEO (ARREGLADO)
// =========================
function cerrarVideo() {

    const modal = document.getElementById("videoCine");
    const musica = document.getElementById("bgMusic");
    const video = document.querySelector("#videoCine video");

    if (modal) {
        modal.style.display = "none";
    }

    // detener video
    if (video) {
        video.pause();
        video.currentTime = 0;
        video.muted = true;
    }

    // 🔥 REACTIVAR MÚSICA
    if (musica) {
        musica.muted = false;
        musica.play().catch(() => {});
    }
}

// =========================
// CORAZONES 🤍
 // =========================
function crearCorazon() {

    const container = document.querySelector(".hearts");
    if (!container) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "🤍";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(crearCorazon, 500);

// =========================
// MENSAJE FINAL
// =========================
function mostrarMensajeFinal() {

    const modal = document.getElementById("mensajeFinal");
    const texto = "Gracias por ser parte de mi historia 💖\nTe quiero mucho ✨";

    if (modal) {
        modal.style.display = "flex";
    }

    escribirCarta(texto, "textoFinal");
}

function cerrarMensajeFinal() {
    document.getElementById("mensajeFinal").style.display = "none";
}

// =========================
// EFECTO ESCRITURA
// =========================
function escribirCarta(texto, elementoId) {

    let i = 0;
    const el = document.getElementById(elementoId);

    if (!el) return;

    el.innerHTML = "";

    function escribir() {
        if (i < texto.length) {

            if (texto[i] === "\n") {
                el.innerHTML += "<br>";
            } else {
                el.innerHTML += texto[i];
            }

            i++;
            setTimeout(escribir, 40);
        }
    }

    escribir();
}