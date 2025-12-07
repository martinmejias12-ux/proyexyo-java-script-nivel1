// obtenemos los elementos del párrafo

function obtenerParrafos() {

    let parrafo = document.getElementsByTagName("p");

    let resultadosParrafos = [];

     

    for (let i = 0; i < parrafo.length; i++) {
        

        let seleccionParrafo = parrafo[i];

        let cadenaParrafo = seleccionParrafo.textContent;     
        
        cadenaParrafo = cadenaParrafo.replace(/[.,;!?¿¡:()\[\]{}0-9"]/g, '');

        cadenaParrafo = cadenaParrafo.replace(/\s+/g, ' ');

        cadenaParrafo = cadenaParrafo.split(" ");

        resultadosParrafos.push(cadenaParrafo);                
    }

    return resultadosParrafos;
    
}

function contadorLetras(arregloTotalParrafos) {

    let sumaCadaParrafo=[];

    for (let i = 0; i < arregloTotalParrafos.length; i++) {

        let sumaParrafo =0;

        let parrafoActual = arregloTotalParrafos[i];

        for (let j = 0; j < parrafoActual.length; j++) {

            let palabra= parrafoActual[j];

            sumaParrafo += palabra.length;         
            
        }

        sumaCadaParrafo.push(sumaParrafo);       
        
    }

    return sumaCadaParrafo;
    
}


function agregarContadorPalabrasHTML(totalLetrasPorParrafo) {
    let agregarParrafo1 = document.querySelector(".parrafo1");
    let contadorParrafo1 =document.createElement("p");
    contadorParrafo1.innerHTML = "Cantidad de palabras: " + totalLetrasPorParrafo[0];
    contadorParrafo1.style.verticalAlign="text-bottom";
    contadorParrafo1.style.textAlign="end";
    contadorParrafo1.style.padding="25px";
    agregarParrafo1.appendChild(contadorParrafo1);
    

    let agregarParrafo2 = document.querySelector(".parrafo2");
    let contadorParrafo2 =document.createElement("p");
    contadorParrafo2.innerHTML = "Cantidad de palabras: " + totalLetrasPorParrafo[1];
    contadorParrafo2.style.verticalAlign="text-bottom";
    contadorParrafo2.style.textAlign="end";
    contadorParrafo2.style.padding="25px";
    agregarParrafo2.appendChild(contadorParrafo2);

    let agregarParrafo3 = document.querySelector(".parrafo3");
    let contadorParrafo3 =document.createElement("p");
    contadorParrafo3.innerHTML = "Cantidad de palabras: " + totalLetrasPorParrafo[2];
    contadorParrafo3.style.verticalAlign="text-bottom";
    contadorParrafo3.style.textAlign="end";
    contadorParrafo3.style.padding="25px";
    agregarParrafo3.appendChild(contadorParrafo3);

    let agregarParrafo4 = document.querySelector(".parrafo4");
    let contadorParrafo4 =document.createElement("p");
    contadorParrafo4.innerHTML = "Cantidad de palabras: " + totalLetrasPorParrafo[3];
    contadorParrafo4.style.verticalAlign="text-bottom";
    contadorParrafo4.style.textAlign="end";
    contadorParrafo4.style.padding="25px";
    agregarParrafo4.appendChild(contadorParrafo4);

    let agregarParrafo5 = document.querySelector(".parrafo5");
    let contadorParrafo5 =document.createElement("p");
    contadorParrafo5.innerHTML = "Cantidad de palabras: " + totalLetrasPorParrafo[4];
    contadorParrafo5.style.verticalAlign="text-bottom";
    contadorParrafo5.style.textAlign="end";
    contadorParrafo5.style.padding="25px";
    agregarParrafo5.appendChild(contadorParrafo5);


}



let arregloTotalParrafos = obtenerParrafos();

console.log(arregloTotalParrafos);

let totalLetrasPorParrafo = contadorLetras(arregloTotalParrafos);

console.log(totalLetrasPorParrafo);

agregarContadorPalabrasHTML(totalLetrasPorParrafo);












