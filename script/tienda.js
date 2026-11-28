
const contenedor = document.querySelector('.productos-container');
let productosGlobales = [];

// Obtener productos deportivos desde DummyJSON
fetch("https://dummyjson.com/products/category/sports-accessories")
    .then(response => {
        if (!response.ok) {
            throw new Error("Error al obtener los productos");
        }
        return response.json();
    })
    .then(data => {
        productosGlobales = data.products;

        const cardsHTML = productosGlobales.map(
            ({ id, title, category, price, thumbnail }) => {

                return `
                    <div class="producto">
                        <img src="${thumbnail}" alt="${title}">

                        <div class="producto-descripcion">
                            <span>${category}</span>
                            <h5>${title}</h5>
                            <h4>$${price.toFixed(2)}</h4>
                        </div>

                        <a id="btn-ver-${id}" class="ver-descripcion">
                            Ver descripción
                        </a>

                        <a id="btn-agregar-${id}" class="carrito">
                            <i class="fal fa-shopping-cart"></i> Agregar
                        </a>
                    </div>
                `;
            }
        );

        contenedor.innerHTML = cardsHTML.join('');
        adjuntarEventos();

    })
    .catch(error => {
        console.error("Error:", error);
        contenedor.innerHTML = "<p>No se pudieron cargar los productos.</p>";
    });


function agregarAlCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem('sportverseCarrito')) || [];

    const indiceExistente = carrito.findIndex(
        item => item.id === producto.id
    );

    if (indiceExistente !== -1) {
        carrito[indiceExistente].cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            title: producto.title,
            price: producto.price,
            image: producto.thumbnail,
            cantidad: 1
        });
    }

    localStorage.setItem('sportverseCarrito', JSON.stringify(carrito));

    alert(`${producto.title} agregado al carrito!`);
}


function adjuntarEventos() {
    productosGlobales.forEach(producto => {

        const boton = document.getElementById(`btn-agregar-${producto.id}`);

        if (boton) {
            boton.addEventListener('click', () => {
                agregarAlCarrito(producto);
            });
        }

        const btnVer = document.getElementById(`btn-ver-${producto.id}`);

        if (btnVer) {
            btnVer.addEventListener('click', () => {
                abrirModal(producto);
            });
        }

    });
}


function abrirModal(producto) {
    document.getElementById('modalImagen').src = producto.thumbnail;
    document.getElementById('modalImagen').alt = producto.title;

    document.getElementById('modalTitulo').textContent = producto.title;
    document.getElementById('modalDescripcion').textContent = producto.description;
    document.getElementById('modalPrecio').textContent = `$${producto.price.toFixed(2)}`;

    document.getElementById('overlayModal').classList.add('visible');
}


function cerrarModal() {
    document.getElementById('overlayModal').classList.remove('visible');
}


document.addEventListener('DOMContentLoaded', () => {

    document.getElementById('btnCerrarModal').addEventListener('click', cerrarModal);

    document.getElementById('overlayModal').addEventListener('click', (e) => {

        if (e.target === document.getElementById('overlayModal')) {
            cerrarModal();
        }

    });

});
