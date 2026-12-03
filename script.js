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


//contact form
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Evita que el formulario se envíe de la manera tradicional

    // Obtén los valores de los campos del formulario
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const mensaje = document.getElementById("mensaje").value;

    // Aquí puedes agregar la lógica para enviar los datos a tu servidor o procesarlos según tus necesidades
    console.log("Nombre:", nombre);
    console.log("Email:", email);
    console.log("Mensaje:", mensaje);

    // Muestra un mensaje de éxito al usuario
    appendAlert('Mensaje enviado con éxito!', 'success')

    // Limpia el formulario después de enviarlo
    document.getElementById("contactForm").reset();
});


const alertPlaceholder = document.getElementById('liveAlertPlaceholder')

const appendAlert = (message, type) => {
  const wrapper = document.createElement('div')
  wrapper.innerHTML = [
    `<div class="alert theme-${type}" role="alert">`,
    `   <p>${message}</p>`,
    '   <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert" aria-label="Close"></button>',
    '</div>'
  ].join('')
  alertPlaceholder.append(wrapper)
}