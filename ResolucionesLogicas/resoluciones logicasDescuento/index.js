document.addEventListener('DOMContentLoaded', () => {
  // Selecciona el form y el párrafo resultado
  const formulario = document.getElementById('formularioDescuento');
  const resultado = document.getElementById('resultado');

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault(); 
   //obtiene los valores de los campos
   const edad = parseInt(document.getElementById('edad').value, 10);
   const esEstudiante = document.getElementById('esEstudiante').checked;
   // Limpia el mensaje anterior
    resultado.textContent = ''; 
    resultado.style.color = 'black';
    //lógica para verificar los descuentos
    if(edad < 18 && esEstudiante) {
      resultado.textContent = '¡Felicidades! Tienes un descuento del 10% ';
      resultado.style.color = 'green';
    } else if (edad>=65) {
      resultado.textContent = '¡Felicidades! Tienes un descuento del 10% ';
      resultado.style.color = 'green';
    } else {
      resultado.textContent = 'Lo siento, no aplicas al descuento.';
      resultado.style.color = 'red';
    }
 });
});
