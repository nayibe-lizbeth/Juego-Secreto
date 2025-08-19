let numeroSecreto = 0;
let intentos = 0 ;
let listaNumerosSorteados = []; //inicalizar lista vacia
let numeroMaximo= 10;

console.log (numeroSecreto);

function asignarTextoElemento (elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;   
}   

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById("valorDeUsuario").value);
    
    console.log(intentos);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento ("p", `Acertaste el numero en ${intentos} ${(intentos === 1 ) ? "vez" : "veces"}`)
        document.getElementById("reiniciar").removeAttribute("disabled");
    }
    else {
        //El usuario no acerto
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento ("p", "El número secreto es menor");
            
        }
        else{
            asignarTextoElemento("p", "El numero secreto es mayor");
        }
        intentos++; //suma los intentos incluyendo el primero

        limpiarCaja(); //Llamamos la funcion caja
    }
    return;
}

function limpiarCaja (){
    let valorCaja = document.querySelector("#valorDeUsuario"); //El # es para indicar que es un Id
    valorCaja.value = "";
    // o tambien se puede 
    // let valorCaja = document.querySelector("#valorDeUsuario").value="";
}

function generarNumeroSecreto(){
    let numeroGenerado = (Math.floor(Math.random()*numeroMaximo)+1);
    
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos los numeros
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("p","Ya se sortearon todos los numeros posibles");
    } 
    else {
        //si el numero generado esta incluido en la lista 
        if (listaNumerosSorteados.includes(numeroGenerado)){ // .includes recorre la lista y mira si algo existe y devuelve true o false
            return generarNumeroSecreto();
        }
        else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales (){
    asignarTextoElemento("h1", "Juego del numero secreto!");
    asignarTextoElemento("p", "Indica un numero del 1 al " + numeroMaximo);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //Limpiar la caja
    limpiarCaja()
    //Indicar mensaje de intervalo de numeros
    //Generar el numero aleatorio
    //Inicializar el numero de intentos
    condicionesIniciales();
    //Deshabilitar el boton de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled","true");
}

condicionesIniciales();


