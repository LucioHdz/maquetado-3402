const formulario = document.getElementById("form-login");

const usuario = localStorage.getItem("usuario");

if (usuario){
    window.location.href = "notas.html"
}

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    
    const nombre = document.getElementById("nombre").value;
    const password = document.getElementById("pass").value;

    if (nombre == "admin" && password == "admin"){
        localStorage.setItem("usuario",nombre);
        window.location.href = "notas.html";
    }else{
        alert("Usuario o contraseña incorrectos")
    }


});



