/**
 * @jest-environment jsdom
 */

const { actualizarDatos } = require("./script.js");

describe("Prueba de funcionalidad - Datos del Estudiante", () => {

  beforeEach(() => {
    document.body.innerHTML = `
      <p id="nombre">Victor Eduardo Mendoza Velásquez</p>
      <p id="carne">0904-22-11336</p>
      <input type="text" id="inputNombre" />
      <input type="text" id="inputCarne" />
    `;
  });

  test("Debe actualizar el nombre cuando el usuario ingresa un nuevo valor", () => {
    document.getElementById("inputNombre").value = "Juan Pérez";
    actualizarDatos();
    expect(document.getElementById("nombre").textContent).toBe("Juan Pérez");
  });

  test("Debe actualizar el carné cuando el usuario ingresa un nuevo valor", () => {
    document.getElementById("inputCarne").value = "1234-56-78901";
    actualizarDatos();
    expect(document.getElementById("carne").textContent).toBe("1234-56-78901");
  });

  test("No debe cambiar el nombre si el campo está vacío", () => {
    document.getElementById("inputNombre").value = "";
    actualizarDatos();
    expect(document.getElementById("nombre").textContent).toBe("Victor Eduardo Mendoza Velásquez");
  });

  test("No debe cambiar el carné si el campo está vacío", () => {
  document.getElementById("inputCarne").value = "";
  actualizarDatos();
  expect(document.getElementById("carne").textContent).toBe("0904-22-11336");
});
});