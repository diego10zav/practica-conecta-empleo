// JavaScript: activa y oculta una sugerencia ficticia para practicar.
const resultado = document.querySelector('#resultado');
document.querySelector('#recomendar').addEventListener('click', () => {
  resultado.classList.remove('oculto');
});
document.querySelector('#ocultar').addEventListener('click', () => {
  resultado.classList.add('oculto');
});
