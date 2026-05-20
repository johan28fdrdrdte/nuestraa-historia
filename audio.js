document.addEventListener("DOMContentLoaded", function () {

    const music = document.getElementById("bgMusic");

    if (!music) return;

    // intentar reproducir apenas carga
    const playMusic = () => {
        music.volume = 0.5;

        music.play().catch(() => {
            console.log("Autoplay bloqueado, esperando interacción...");
        });

        // quitar listeners después de que funcione
        document.removeEventListener("click", playMusic);
        document.removeEventListener("touchstart", playMusic);
    };

    // intentar automático
    playMusic();

    // fallback si está bloqueado
    document.addEventListener("click", playMusic);
    document.addEventListener("touchstart", playMusic);
});