let nombre = prompt("Ingrese el nombre del cliente:");
let codigo = parseInt(prompt("Ingrese el código del producto (1-4):"));
let cantidad = parseInt(prompt("Ingrese la cantidad de unidades:"));
let precio;
let producto;
switch (codigo) {
    case 1:
        precio = 18000;
        producto = "Teclado";
        break;
    case 2:
        precio = 12000;
        producto = "Mouse";
        break;
    case 3:
        precio = 25000;
        producto = "Auriculares";
        break;
    case 4:
        precio = 95000;
        producto = "Monitor";
        break;
    default:
        console.log("Código inválido");
}
let subtotal = precio * cantidad;
let descuento = 0;
if (cantidad >= 3) {
    descuento = subtotal * 0.20;
} else if (cantidad === 2) {
    descuento = subtotal * 0.17;
}
let total = subtotal - descuento;
console.log("----- Detalle de la compra -----");
console.log("Cliente:", nombre);
console.log("Producto:", producto);
console.log("Precio unitario: $", precio);
console.log("Cantidad:", cantidad);
console.log("Subtotal: $", subtotal);
console.log("Descuento: $", descuento);
console.log("Total a pagar: $", total);