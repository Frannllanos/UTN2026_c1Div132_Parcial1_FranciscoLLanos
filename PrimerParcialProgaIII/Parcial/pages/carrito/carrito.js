function obtenerCarrito() 
{
    let carritoJSON = localStorage.getItem("carrito");
    if(carritoJSON) {
        return JSON.parse(carritoJSON);
    }
    return[];
}

function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");
    let carrito = obtenerCarrito();
    let valorFinal = document.getElementById("valor-final");
    let total = 0;
    limpiarTablaCarrito(); //limpio la tabla antes de recorrer, dejando solo el encabezado original
    carrito.forEach(producto => { //por cada producto del carrito le hago una linea con el nombre, cantidad y precio
        tabla.innerHTML += `
        <tr>
            <td>${producto.nombre}</td>
            <td>${producto.cantidad}</td>
            <td>$${producto.precio}</td>
        </tr>`;
        total += producto.precio * producto.cantidad; //calculo el precio x cantidad de cada producto y lo sumo a total
    });
    valorFinal.innerText = `El valor final a pagar es de: $${total}`; //muestra el total acumulado de todos los productos en pesos
}

function limpiarCarrito() 
{
    localStorage.removeItem("carrito"); 
    cargarProductosCarrito();
    alert("Carrito limpiado correctamente");
}

function limpiarTablaCarrito() { //dejo la tabla solo con la primera fila del encabezado
    let tabla = document.getElementById("tabla-carrito"); //obtengo la tabla del carrito
    tabla.innerHTML = ` 
    <tr class="fila-header-carrito">
        <td class="celda-header-tabla-carrito">Nombre del producto</td>
        <td class="celda-header-tabla-carrito">Cantidad</td>
        <td class="celda-header-tabla-carrito">Precio unitario</td>
    </tr>`; //hago la misma tabla que tenemos en el html con el fin de resetearla
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});
