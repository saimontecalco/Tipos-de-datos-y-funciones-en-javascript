/*
Nombre: Saimon
Apellido: Tecalco
Grupo: 06IDPRMA
Matricula: 2403230384
*/


var myVar = 7;
var myVarA = 30;
var myVarB = 20;
var resultado = 0;

var resultado = resta(myVarA, myVarB);
console.log(resultado);

console.log(suma( myVarA, myVarB) );

/**
 * 
 * @param {number} a 
 * @param {number} b 
 * @param {number} tipoOperacion 
 * @returns 
 */
function operacion(a, b, tipoOperacion)
{
    if(tipoOperacion===0)
        {
            return suma(a, b);
        } 
    else if(tipoOperacion===1)
        {
            return resta(a, b);
        }
    else if(tipoOperacion===2)
        {
            return multiplicacion(a, b);
        }
    return divicion(a, b);
}

function suma(a, b)
{
    return (a + b);
}

function divicion(a, b)
{
    return (a / b);
}

function multiplicacion(a, b)
{
    return (a * b);
}

function resta(a, b)
{
    return (a - b);
}