import validar from "./utilidades.js";
const btnValidar =  document.getElementById("btnConsultar");

btnValidar.addEventListener("click", function(){
    const txtNumero = parseInt(document.getElementById("txtNumero").value);
    const validacion = validar(txtNumero)?`El anio ${txtNumero} es bisiesto` : `El anio ${txtNumero} No es bisiesto` 
    document.getElementById("txtNumero").value="";
    Swal.fire({
        title: 'Resultado',
        text: validacion,
        icon: 'info',
        confirmButtonText: 'OK'
    });
})