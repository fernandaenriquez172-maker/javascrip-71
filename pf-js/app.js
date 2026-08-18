/*** En javascrip hay 3 forma de declarar varables
*!Existe una forma que ya no se recomienda su uso
*!var
*
* 
* a las variables que pueden ser asignadas {pueden cambiar e un 
* futuro el valor que tiene} se declaran:
* ? let nombreVariable = vcalor;
* 
* * el operador = se conoce como operador de asignacion
*una vez creada una variable podemos usarla en otros lugares del codigo
utilizando su nombre, las variables al ser utilizadas no van entre ""
*
* las variables que no puede ser reasignadas (su valor no puede cambiar)
* se declaran:
* ! const nombrevariable = valor;
* 
* nota:
* palabras reservadas: son plabras que utilizan el lenguiaje de progrmacion 
* y si intentamos usarlas en otros lados pueden generar errores 
*/

let nombre = "fernanda"; // tipo string
console.log(nombre);
console.log(name);
const birthyear= 2002 // tipo numero
console.log(birthyear);

/* reasignando una variable (Cambiando el valor que tiene)
 cuando reasignamos una variable (una variable ya creada)
 !ya no es necesario poner let
*/

nombre = "emiliano";
console.log(nombre);
console.log(name);

/** seccion de prueba 
*
* 
* 
birthyear = 20003;
*/

/**Concatenar:
 * nos permite pegar eñl valor de una variable a un texto
 */
console.log "Hola soy " + nombre + " y estoy en gen con " + name + " naci en el año " + birthyear