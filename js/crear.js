const usuario = localStorage.getItem("usuario"); 

if (!usuario) window.location.href = "index.html"

const formulario = document.getElementById("form-add");

const eventoFormulario = (evt)=>{
    evt.preventDefault();
    const titulo = document.getElementById("titulo").value;
    const descripcion = document.getElementById("descripcion").value;
    const color = document.getElementById("color").value;
    // let notas = JSON.parse(localStorage.getItem("notas")) || [];
    let notas = JSON.parse(localStorage.getItem("notas")); // arreglo o null
    if (!notas) notas = [];
    const nuevaNota = {
        titulo: titulo,
        descripcion,
        color,
        id: Date.now(),
    }
    
    notas.push(nuevaNota);
    // notas = [...notas,nuevaNota];
    localStorage.setItem("notas",JSON.stringify(notas));
    window.location.href = "notas.html"
}




formulario.addEventListener("submit",eventoFormulario);
