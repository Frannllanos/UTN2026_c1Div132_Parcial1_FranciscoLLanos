//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    let carritoJSON = localStorage.getItem("carrito");
    if(carritoJSON){
        return JSON.parse(carritoJSON);
    }
    return[];
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    console.log(carrito); //mostramos el carrito por console, ponemos el console.log en la funcion para no agregar contenido extra a sumarAlCarrito
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    let producto = elementoClickeado.parentElement; //Busca al padre directo del boton
    let nombre = producto.querySelector(".nombre-producto").innerText;
    let precioComoTexto = producto.querySelector(".precio-producto").innerText;
    let precio = Number(precioComoTexto.replace("$", ""));
    let carrito = obtenerCarrito();
    let productoEnCarrito = carrito.find(producto => producto.nombre === nombre); //buscamos el producto en el carrito para saber si ya lo tiene

    if(productoEnCarrito) { //si lo tiene solo aumenta en 1
        productoEnCarrito.cantidad++;
    } else { //si no lo tiene pushea al carrito el objeto
        carrito.push({nombre: nombre, precio: precio, cantidad: 1});
    }
    alert(`Un/una: ${nombre} fue agregado al carrito`); //tiro alert como dice la consigna
    guardarCarrito(carrito); 

}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    let producto = elementoClickeado.parentElement;
    let nombre = producto.querySelector(".nombre-producto").innerText;
    let carrito = obtenerCarrito();
    let productoEnCarrito = carrito.find(producto => producto.nombre === nombre);

    if(carrito.length === 0) { //si el carrito no tiene ningun producto tiro el alert directamente
        alert(`No hay ningun producto guardado en el carrito`);
        return;
    }

    if(!productoEnCarrito) { //si no hay mas de ese producto en el carrito, hago un alert con su nombre
        alert(`No hay mas ${nombre} en el carrito`);
        return;
    } else {
        productoEnCarrito.cantidad--; //si hay de ese producto en el carrito disminuimos la cantidad en 1 y tiro el aler
        alert(`Un/una: ${nombre} fue eliminado del carrrito`);
    }

    if(productoEnCarrito.cantidad === 0) {
        carrito = carrito.filter(producto => producto.nombre !== nombre); //hago carrito devuelta con todos los distintos al producto con catidad 0
    }
    guardarCarrito(carrito); //guardamos el nuevo carrito
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
