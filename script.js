// BUSCADOR Y FILTROS
const buscador = document.getElementById("buscar");
const tarjetas = document.querySelectorAll(".moto");
const mensajeSinResultados = document.getElementById("sin-resultados");

let categoriaActual = "todas";

function aplicarFiltros() {
    const texto = buscador.value.toLowerCase().trim();
    let visibles = 0;

    tarjetas.forEach((moto) => {
        const categoria = moto.dataset.categoria;
        const contenido = moto.textContent.toLowerCase();

        const coincideCategoria =
            categoriaActual === "todas" || categoria === categoriaActual;

        const coincideTexto = contenido.includes(texto);

        const mostrar = coincideCategoria && coincideTexto;

        moto.style.display = mostrar ? "" : "none";

        if (mostrar) {
            visibles++;
        }
    });

    mensajeSinResultados.hidden = visibles !== 0;
}

// FILTRAR POR CATEGORÍA
function filtrar(categoria, boton) {
    categoriaActual = categoria;

    document.querySelectorAll(".filtros button").forEach((elemento) => {
        elemento.classList.remove("activo");
    });

    boton.classList.add("activo");

    aplicarFiltros();
}

// BUSCAR AL ESCRIBIR
buscador.addEventListener("input", aplicarFiltros);


// MOSTRAR INFORMACIÓN DE CADA MOTO
function verMoto(nombre) {
    const motoSeleccionada = [...tarjetas].find((moto) => {
        return moto.querySelector("h3").textContent.trim() === nombre;
    });

    if (!motoSeleccionada) {
        alert("No se encontró la información de esta motocicleta.");
        return;
    }

    const informacion = motoSeleccionada.querySelector(".informacion").innerText;

    alert(informacion);
}


// REPRODUCIR VIDEO LOCAL
const videoLocal = document.getElementById("videoLocal");
const reproductor = document.getElementById("reproductor");

let videoAnterior = null;

videoLocal.addEventListener("change", function () {
    const archivo = this.files[0];

    if (!archivo) {
        return;
    }

    if (!archivo.type.startsWith("video/")) {
        alert("Selecciona un archivo de video válido.");
        this.value = "";
        return;
    }

    if (videoAnterior) {
        URL.revokeObjectURL(videoAnterior);
    }

    videoAnterior = URL.createObjectURL(archivo);

    reproductor.src = videoAnterior;
    reproductor.load();

    reproductor.play().catch(() => {
        console.log("Presiona reproducir para iniciar el video.");
    });
});


// FORMULARIO DE CONTACTO
const formulario = document.getElementById("formulario-contacto");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const modelo = document.getElementById("modelo").value;

    document.getElementById("respuesta-formulario").textContent =
        `¡Gracias, ${nombre}! Tu solicitud sobre la ${modelo} quedó registrada.`;

    formulario.reset();
});


// APLICAR FILTROS AL CARGAR LA PÁGINA
aplicarFiltros();