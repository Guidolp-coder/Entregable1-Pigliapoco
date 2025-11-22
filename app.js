let nombre = prompt("¿Como te llamas?");
saludo = alert("Hola, " + nombre + " bienvenido/a a la mejor tienda de peluches!! ");


let total = 0;
let tamaño;

do {
    tamaño = prompt(
        "Elija de que tamaño quieres el peluche: \n1. Grande $30000\n2. Mediano $ 20000\n3. Chico $10000\n4. Finalizar ");


    switch (tamaño) {
        case "1":
            total = total + 30000
            alert("El total hasta el momento es de $" + total);
            break;

        case "2":
            total = total + 20000
            alert("El total hasta el momento es de $" + total);
            break;

        case "3":
            total = total + 10000
            alert("El total hasta el momento es de $" + total);
            break;

        case "4":
            alert("Gracias por confiar en tienda peluches!! Total de compra: $" + total);
            break;

        default:
            alert(" UPS!! Esa opción es incorrecta  ");
    }
} while (tamaño != "4");