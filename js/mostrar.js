const usuarioLogeado  = localStorage.getItem("usuario");

if (!usuarioLogeado) window.location.href = "index.html";


function mostrarNotas(listaHTML,notas){
    listaHTML.innerHTML = "";
    notas.map((nota)=>{
        const li = document.createElement("li");
        li.style.backgroundColor = nota.color;
        li.innerHTML = `<h3>${nota.titulo}</h3>
            <p>${nota.descripcion}</p>
            <button type="button" onclick='eliminarNota(${nota.id})'>
                    <i class="bi bi-trash3-fill"></i>
            </button>
        `;
        listaHTML.appendChild(li);
    });
}

function eliminarNota(id){
    let notas = JSON.parse(localStorage.getItem("notas")) || [];
    notas = notas.filter(nota=>nota.id != id);
    localStorage.setItem("notas",JSON.stringify(notas));
    window.location.href = "notas.html";
}


document.addEventListener("DOMContentLoaded",()=>{
    //renderiza cuando la pagina se carge por completo
    const listaNotas = document.querySelector("ul");

    const notas = JSON.parse(localStorage.getItem("notas")) || [];

    mostrarNotas(listaNotas,notas);

});