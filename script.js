function actualizarDatos() {
    const nuevoNombre = document.getElementById("inputNombre").value;
    const nuevoCarne = document.getElementById("inputCarne").value;

    if (nuevoNombre.trim() !== "") {
        document.getElementById("nombre").textContent = nuevoNombre;
    }
    if (nuevoCarne.trim() !== "") {
        document.getElementById("carne").textContent = nuevoCarne;
    }
}

if (typeof module !== "undefined") {
    module.exports = { actualizarDatos };
}