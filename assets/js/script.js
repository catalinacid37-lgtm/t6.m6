// 1. Función para validar número
function validar_numero(callback) {
    let dato = prompt("Ingrese un número:");

    if (!isNaN(dato) && dato !== "") {
        callback("Correcto: el número ingresado es válido", Number(dato));
    } else {
        callback("Error: Usted ingresó caracteres incorrectos", null);
    }
}

// 2. Función que calcula la sumatoria de números impares
// y avisa después de 5 segundos
function calcular_y_avisar_despues(numero, callback) {
    let suma = 0;

    for (let i = 1; i <= numero; i++) {
        if (i % 2 !== 0) {
            suma += i;
        }
    }

    setTimeout(() => {
        callback(suma);
    }, 5000);
}

// Callback para mostrar resultado con retardo
function avisoSumatoria(resultado) {
    console.log(
        "El valor de la sumatoria es " + resultado +
        ". Este resultado se obtuvo hace 5 segundos"
    );
}

// 3. Función que calcula sumatorias sucesivas
function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
    let resultado = 0;

    for (let i = 1; i <= numero; i++) {
        resultado += (i * (i + 1)) / 2;
    }

    if (resultado < 1000) {
        callback(resultado);
    } else {
        callback_error(resultado);
    }
}

// Callback cuando el resultado es válido
function exito(resultado) {
    console.log("Las sumatorias sucesivas del número es " + resultado);
}

// Callback cuando el resultado supera el límite
function error(resultado) {
    console.log(
        "El número sobrepasa el objetivo de la función. Resultado obtenido: " +
        resultado
    );
}

// Ejecución general
function iniciar() {
    validar_numero((mensaje, numero) => {
        alert(mensaje);

        if (numero !== null) {
            calcular_y_avisar_despues(numero, avisoSumatoria);
            calcular_y_avisar_dependiendo(numero, exito, error);
        }
    });
}
