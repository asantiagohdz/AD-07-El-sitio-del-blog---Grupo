// Inicio de JavaScript AjoloTips

document.addEventListener("DOMContentLoaded", function () {

    const tips = [
        "Antes de programar, revisa tu rama con git branch.",
        "¿Error 403? Revisa tus permisos y tu token de GitHub.",
        "Guarda tus cambios antes de entrar en crisis.",
        "Usa git status para saber qué archivos modificaste.",
        "Un buen commit explica qué cambiaste, no solo que sobreviviste.",
        "Antes de hacer push, revisa que todo funcione.",
        "El café no corrige bugs, pero acompaña el sufrimiento.",
        "Divide los problemas grandes en problemas pequeños.",
        "No tengas miedo de equivocarte. Así aprenden los developers.",
        "Nunca compartas tu token de GitHub."
    ];

    const boton = document.getElementById("ajolo-boton");
    const texto = document.getElementById("ajolo-tip");

    let anterior = -1;

    boton.addEventListener("click", function () {

        let numero;

        do {
            numero = Math.floor(Math.random() * tips.length);
        } while (numero === anterior);

        texto.textContent = tips[numero];
        anterior = numero;

    });

});

// Fin de JavaScript AjoloTips