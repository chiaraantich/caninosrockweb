const tickets = [
    { nombre: "TICKET DIA 1", precio: 100000, cantidad: 0 },
    { nombre: "TICKET DIA 2", precio: 100000, cantidad: 0 },
    { nombre: "TICKET FINDE SEMANA", precio: 200000, cantidad: 0 },
];

function cambiarCantidad(index, delta) {
    tickets[index].cantidad = Math.max(0, tickets[index].cantidad + delta);
    document.getElementById(`qty-${index}`).textContent = tickets[index].cantidad;
    actualizarResumen();
}

function actualizarResumen() {
    const container = document.getElementById("resumen-items");
    container.innerHTML = "";

    const SERVICIO = 2000;
    const ENVIO = 5000;
    const DESCUENTO_PCT = 0.15;

    let subtotalTickets = 0;

    tickets.forEach(t => {
        if (t.cantidad > 0) {
            const subtotal = t.precio * t.cantidad;
            subtotalTickets += subtotal;
            const div = document.createElement("div");
            div.className = "resumen-item";
            div.innerHTML = `<span>${t.nombre} (x${t.cantidad})</span><span>$${subtotal.toLocaleString("es-AR")}</span>`;
            container.appendChild(div);
        }
    });

    if (subtotalTickets > 0) {
        const descuento = subtotalTickets * DESCUENTO_PCT;
        const total = subtotalTickets + SERVICIO + ENVIO - descuento;

        agregarLinea(container, "Servicios", SERVICIO);
        agregarLinea(container, "Envío", ENVIO);
        agregarLinea(container, "Descuento (15%)", -descuento);

        document.getElementById("total-valor").textContent = `$${total.toLocaleString("es-AR")}`;
        document.getElementById("btn-finalizar").style.display = "block";
    } else {
        document.getElementById("total-valor").textContent = `$0`;
        document.getElementById("btn-finalizar").style.display = "none";
    }
}

function agregarLinea(container, label, valor) {
    const div = document.createElement("div");
    div.className = "resumen-item";
    const valorFormateado = `${valor < 0 ? "-" : ""}$${Math.abs(valor).toLocaleString("es-AR")}`;
    div.innerHTML = `<span>${label}</span><span>${valorFormateado}</span>`;
    container.appendChild(div);
}

function irACompra() {
    const SERVICIO = 2000;
    const ENVIO = 5000;
    const DESCUENTO_PCT = 0.15;

    let subtotalTickets = 0;
    const itemsCarrito = [];

    tickets.forEach(t => {
        if (t.cantidad > 0) {
            const subtotal = t.precio * t.cantidad;
            subtotalTickets += subtotal;
            itemsCarrito.push({ nombre: t.nombre, cantidad: t.cantidad, subtotal });
        }
    });

    const descuento = subtotalTickets * DESCUENTO_PCT;
    const total = subtotalTickets + SERVICIO + ENVIO - descuento;

    const carritoData = {
        items: itemsCarrito,
        servicio: SERVICIO,
        envio: ENVIO,
        descuento,
        total
    };

    sessionStorage.setItem("carritoCaninos", JSON.stringify(carritoData));
    window.location.href = "compra.html";
}