/**
* función 1: Devuelve un valor
* Calcula la puntación final al multiplicar el total de aciertos por el valor de 
* @param {number} aciertos - El número de respuestas correctas.
* @param {number} valor_acierto - El valor de cada acierto.
* @returns {number} La puntación total.
*/
function calcularPuntuacion(aciertos, valor_acierto) {
    let puntación_final = aciertos * valor_acierto
    return puntación_final;
}

/** 
 * función 2: Realiza una acción (No devuelve un valor)
 * Muestra un mensaje en el documento HTML.
 * @param {string} nombre_usuario - El nombre de la persona a saludar.
 */
function mostrarSaludo(nombre_usuario) {
    // Busca un elemento en el documento HTML con el id "resultado_saludo"
    const elemento_saludo = document.getElementById("resultado_saludo");
    // Cambia el contenido de ese elemento
    elemento_saludo.textContent = "¡Hola, " + nombre_usuario + "! Es un placer tenerlos aquí.";
}


