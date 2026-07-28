//console.log(alert("estoy funcionando con javascript"))

function clasificarnumero (n){
    let tipo;

    if (n > 0)
        tipo = "positivo";
    else
    if (n < 0)
        tipo = "negativo";
    else
        tipo = "cero";

    const magnitud = Math.abs(n);
    let sumadigitos = 0;

    const str = String(magnitud);

    for (const ch of str){
        sumadigitos += Number(ch);
    }

    return {tipo, sumadigitos};

}

console.log(clasificarnumero(123));
console.log(clasificarnumero(-45));
console.log(clasificarnumero(0));

console.log("====== Ejercicio de arreglos y funciones ======");

function filtrarParesYMedia(arr) {
    const pares = arr.filter(x => x % 2 === 0);  //Una función flecha utiliza el símbolo (=>)     Una función flecha siempre se escribe como una expresión de función.
    
    //filtramos los valores del arreglo con los 
    if (pares.length === 0) {
    console.log("No hay números pares en el arreglo.");
    return [];
    }
    const media = pares.reduce((a, b) => a + b, 0) / pares.length; //.reduce sirve para "reducir" o sintetizar toda la lista a un solo resultado, como una suma total, un objeto agrupado o un valor máximo.
    console.log("Media de pares:", media);
    return pares;
   }
   // Ejemplos
   console.log(filtrarParesYMedia([1,2,3,4,5]));
   console.log(filtrarParesYMedia([1,3,5])); 



