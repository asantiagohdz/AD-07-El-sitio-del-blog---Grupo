function colorAleatorio(elemento){
    const colores = ["green", "blue", "red"]
    const indiceAleatorio = Math.floor(Math.random() * colores.length)
    elemento.style.backgroundColor = colores[indiceAleatorio];
}

const todosLosH5 = document.querySelectorAll("h5");

todosLosH5.forEach((h5) => {
    h5.addEventListener("click", () => {
        colorAleatorio(h5);
    });
});