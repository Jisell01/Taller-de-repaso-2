// SELECCIONAMOS EL CONTENEDOR HTML

// Aquí vamos a insertar todas las tarjetas dinámicamente
const catalogo = document.getElementById("catalogo");


// FUNCIÓN PARA TRAER EL JSON

// Esta función usa fetch para leer el archivo productos.json
// Luego envía la información a la función que dibuja las tarjetas

function cargarProductos() {

    fetch("productos.json")

        .then(response => response.json())

        .then(data => {

            // Cuando llegan los datos correctamente
            // se envían para construir el catálogo
            renderizarProductos(data);

        })

        .catch(error => {

            // Si ocurre algún error al cargar el archivo
            console.log("No fue posible cargar los productos:", error);

        });

}


// FUNCIÓN QUE CREA EL CATÁLOGO

// Recorre el arreglo del JSON y crea una tarjeta por producto

function renderizarProductos(productos) {

    productos.forEach(producto => {

        const card = crearCard(producto);

        // Insertamos cada tarjeta dentro del contenedor principal
        catalogo.appendChild(card);

    });

}

// FUNCIÓN PARA CREAR CADA TARJETA

// Aquí construimos cada producto paso a paso con createElement

function crearCard(producto) {

    const card = document.createElement("div");

    card.classList.add("card");


    // Imagen del producto

    const img = document.createElement("img");

    img.src = producto.imagen;


    // Nombre del producto

    const nombre = document.createElement("h2");

    nombre.textContent = producto.nombre;


    // Descripción corta

    const descripcion = document.createElement("p");

    descripcion.textContent = producto.descripcion;


    // Precio del producto

    const precio = document.createElement("p");

    precio.textContent = "$ " + producto.precio.toFixed(2);

    precio.classList.add("precio");


    // BOTÓN AGREGAR AL CARRITO

    // Este botón cambia su texto cuando se presiona
    // y queda desactivado después

    const btnCarrito = document.createElement("button");

    btnCarrito.textContent = "Agregar";

    btnCarrito.classList.add("btn-carrito");


    btnCarrito.addEventListener("click", function () {

        btnCarrito.textContent = "Agregado";

        btnCarrito.disabled = true;

    });


    // BOTÓN MOSTRAR RESEÑAS

    // Permite mostrar u ocultar las reseñas del producto

    const btnReseñas = document.createElement("button");

    btnReseñas.textContent = "Reseñas";

    btnReseñas.classList.add("btn-reseñas");


    // Creamos el contenedor donde irán las reseñas

    const contenedorReseñas = crearReseñas(producto.reseñas);


    btnReseñas.addEventListener("click", function () {

        // Si están ocultas se muestran

        if (contenedorReseñas.style.display === "none") {

            contenedorReseñas.style.display = "block";

            btnReseñas.textContent = "Ocultar reseñas";

        }

        // Si están visibles se ocultan otra vez

        else {

            contenedorReseñas.style.display = "none";

            btnReseñas.textContent = "Reseñas";

        }

    });


    // ARMAMOS LA TARJETA FINAL

    // Aquí agregamos todos los elementos dentro del div principal

    card.appendChild(img);

    card.appendChild(nombre);

    card.appendChild(descripcion);

    card.appendChild(precio);

    card.appendChild(btnCarrito);

    card.appendChild(btnReseñas);

    card.appendChild(contenedorReseñas);


    return card;

}


// FUNCIÓN PARA CREAR RESEÑAS

// Genera dinámicamente la lista de comentarios del producto

function crearReseñas(reseñas) {

    const contenedor = document.createElement("div");

    contenedor.classList.add("reseñas");

    // Por defecto las reseñas empiezan ocultas
    contenedor.style.display = "none";


    // Si el producto no tiene reseñas

    if (reseñas.length === 0) {

        const mensaje = document.createElement("p");

        mensaje.textContent = "Este producto aún no tiene reseñas.";

        contenedor.appendChild(mensaje);

        return contenedor;

    }


    // Si sí tiene reseñas se muestran una por una

    reseñas.forEach(r => {

        const reseña = document.createElement("p");

        reseña.textContent =
            r.usuario + " • " + r.fecha + " → " + r.texto;

        contenedor.appendChild(reseña);

    });


    return contenedor;

}

// INICIO DEL PROGRAMA

// Ejecutamos la función principal para cargar el catálogo

cargarProductos();