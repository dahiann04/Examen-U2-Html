const nombre = document.querySelector(".nombre");
const email = document.querySelector(".email");
const edad = document.querySelector(".edad");
const pais = document.querySelector(".pais");
const texto = document.getElementById("texto");
const form = document.getElementById("formulario");

const nombreGuardado = localStorage.getItem("nombre");
if (nombreGuardado) {
    texto.textContent = `Bienvenido de nuevo, ${nombreGuardado}`;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (nombre.value === "") {
        texto.textContent = "Error, el nombre no puede estar vacío";
        return;
    } else if (email.value === "") {
        texto.textContent = "Error, el email no puede estar vacío";
        return;
    } else if (pais.value === "") {
        texto.textContent = "Error, el país no puede estar vacío";
        return;
    } else if (edad.value === "" || edad.value == 0) {
        texto.textContent = "Error, la edad no puede estar vacía o cero";
        return;
    }
    localStorage.setItem("nombre", nombre.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("edad", edad.value);
    localStorage.setItem("pais", pais.value);

    texto.textContent = "Formulario enviado correctamente";
    const datos = document.getElementById("datos");
    if (datos) {
        datos.textContent = `Nombre: ${nombre.value} Email: ${email.value} Edad: ${edad.value} País: ${pais.value}`;
    }
});
