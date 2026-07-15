//eligimos los elementos de html
const quoteElement = document.getElementById('quote');
const buttonElement= document.getElementById('new-quote-btn');
async function traducirTexto(texto) {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=es&dt=t&q=${encodeURI(texto)}`;
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    return datos [0][0][0]; //esto  extrae el texto traducido
}
//funcion  para  tener la frase desde la API
async function obtenerFrase() {
    //efecto que hace invisible el texto actual
    quoteElement.style.opacity = 0;

    // Esperamos un momento para que se vea la transición (350ms)
    setTimeout(async () => {
        quoteElement.innerText = "Cargando...";
        
        try {
            const respuesta = await fetch('https://api.adviceslip.com/advice');
            const datos = await respuesta.json();
            
            //cambiamos el texto
            const fraseTraducida = await traducirTexto(datos.slip.advice);
            
            quoteElement.innerText = `"${fraseTraducida}"`;
            //efecto que hace visible el nuevo texto
            quoteElement.style.opacity = 1;
        } catch (error) {
            quoteElement.innerText = "Error al traducir la frase.";
            quoteElement.style.opacity = 1;
        }
    }, 350); // Este tiempo debe coincidir con el del CSS
}
//escuchamos el clic en el boton para activar la funcion jeje
buttonElement.addEventListener('click', obtenerFrase);