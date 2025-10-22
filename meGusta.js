const botones = document.querySelectorAll(".megusta");

botones.forEach((boton, index) => {
    boton.addEventListener("click", () => {
        const contador = document.querySelectorAll(".contador")[index];
        let likes = parseInt(contador.textContent);
        likes++;
        contador.textContent = likes;
    });
})