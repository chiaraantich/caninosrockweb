function cargarResumen() {
	const raw = sessionStorage.getItem("carritoCaninos");
	const container = document.getElementById("resumen-items");
	const totalEl = document.getElementById("total-valor");

	if (!raw) {
		container.innerHTML = '<p style="font-size:14px; color:rgba(255,255,255,0.4);">No hay tickets seleccionados.</p>';
		return;
	}

	const carrito = JSON.parse(raw);
	container.innerHTML = "";

	carrito.items.forEach(item => {
		const div = document.createElement("div");
		div.className = "resumen-item";
		div.innerHTML = "<span>" + item.nombre + " (x" + item.cantidad + ")</span><span>$" + item.subtotal.toLocaleString("es-AR") + "</span>";
		container.appendChild(div);
	});

	agregarLinea(container, "Servicios", carrito.servicio);
	agregarLinea(container, "Envío", carrito.envio);
	agregarLinea(container, "Descuento (15%)", -carrito.descuento);

	totalEl.textContent = "$" + carrito.total.toLocaleString("es-AR");
}

function agregarLinea(container, label, valor) {
	const div = document.createElement("div");
	div.className = "resumen-item";
	const valorFormateado = (valor < 0 ? "-" : "") + "$" + Math.abs(valor).toLocaleString("es-AR");
	div.innerHTML = "<span>" + label + "</span><span>" + valorFormateado + "</span>";
	container.appendChild(div);
}

// ── Validación de campos rellenos ──────────────────────────────────────────

function verificarCamposPaso1() {
	const ids = ["email", "nombre", "apellido", "documento", "codarea", "celular"];
	const llenos = ids.every(id => document.getElementById(id).value.trim() !== "");
	const terminos = document.getElementById("terminos").checked;
	const btn = document.getElementById("btn-continuar");
	btn.classList.toggle("activo", llenos && terminos);
	btn.disabled = !(llenos && terminos);
}

function verificarCamposPaso2() {
	const ids = ["provincia", "ciudad", "direccion", "codpostal"];
	const llenos = ids.every(id => document.getElementById(id).value.trim() !== "");
	const btn = document.getElementById("btn-continuar-envio");
	btn.classList.toggle("activo", llenos);
	btn.disabled = !llenos;
}

function verificarCamposPaso3() {
	const ids = ["num-tarjeta", "titular", "vencimiento", "cvv", "dni-titular"];
	const llenos = ids.every(id => document.getElementById(id).value.trim() !== "");
	const btn = document.getElementById("btn-confirmar-compra");
	btn.classList.toggle("activo", llenos);
	btn.disabled = !llenos;
}

// ── Confirmar pasos ────────────────────────────────────────────────────────

function confirmarDatosPersonales() {
	const email    = document.getElementById("email").value.trim();
	const nombre   = document.getElementById("nombre").value.trim();
	const apellido = document.getElementById("apellido").value.trim();
	const doc      = document.getElementById("documento").value.trim();
	const codarea  = document.getElementById("codarea").value.trim();
	const celular  = document.getElementById("celular").value.trim();

	document.getElementById("res-email").textContent     = email;
	document.getElementById("res-nombre").textContent    = nombre + " " + apellido;
	document.getElementById("res-documento").textContent = doc;
	document.getElementById("res-telefono").textContent  = (codarea ? codarea + " " : "") + celular;

	document.getElementById("step-1-form").style.display      = "none";
	document.getElementById("step-1-resumen").style.display   = "flex";
	document.getElementById("step-2-collapsed").style.display = "none";
	document.getElementById("step-2-form").style.display      = "flex";

	document.getElementById("step-2-form").scrollIntoView({ behavior: "smooth", block: "start" });
}

function confirmarEnvio() {
	const provincia  = document.getElementById("provincia").value.trim();
	const ciudad     = document.getElementById("ciudad").value.trim();
	const direccion  = document.getElementById("direccion").value.trim();
	const codpostal  = document.getElementById("codpostal").value.trim();

	document.getElementById("res-provincia-ciudad").textContent = provincia + ", " + ciudad;
	document.getElementById("res-direccion").textContent        = direccion + (codpostal ? " (CP " + codpostal + ")" : "");

	document.getElementById("step-2-form").style.display    = "none";
	document.getElementById("step-2-resumen").style.display = "flex";
	document.getElementById("step-3-collapsed").style.display = "none";
	document.getElementById("step-3-form").style.display    = "flex";

	document.getElementById("step-3-form").scrollIntoView({ behavior: "smooth", block: "start" });
}

function confirmarCompra() {
    ["step-1-form", "step-1-resumen",
     "step-2-collapsed", "step-2-form", "step-2-resumen",
     "step-3-collapsed", "step-3-form"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
    });

    document.querySelector(".resumen-card-compra").style.display = "none";

    document.querySelector(".compra-form-wrapper").style.flex = "1 1 100%";

    document.getElementById("step-exito").style.display = "flex";
    document.getElementById("step-exito").scrollIntoView({ behavior: "smooth", block: "start" });
}

// ── Autofill ───────────────────────────────────────────────────────────────

function rellenarFormulario() {
	document.getElementById("email").value      = "tomasmartinez@gmail.com";
	document.getElementById("nombre").value     = "Tomas";
	document.getElementById("apellido").value   = "Martinez";
	document.getElementById("documento").value  = "44222666";
	document.getElementById("codarea").value    = "+54 9";
	document.getElementById("celular").value    = "11 2222 3333";
	document.getElementById("terminos").checked = true;
	verificarCamposPaso1();
}

function rellenarEnvio() {
	document.getElementById("provincia").value  = "Córdoba";
	document.getElementById("ciudad").value     = "Córdoba Capital";
	document.getElementById("direccion").value  = "Bv. Los Granaderos, 3031";
	document.getElementById("codpostal").value  = "5000";
	verificarCamposPaso2();
}

function rellenarPago() {
    document.getElementById("num-tarjeta").value  = "1111 2222 3333 4444";
    document.getElementById("titular").value      = "Tomas Martinez";
    document.getElementById("vencimiento").value  = "01 / 32";
    document.getElementById("cvv").value          = "012";
    document.getElementById("dni-titular").value  = "22333444";
    verificarCamposPaso3();
}

// ── Listeners de validación ────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", function () {
	// Paso 1: deshabilitar botón inicialmente
	const btn1 = document.getElementById("btn-continuar");
	btn1.disabled = true;

	["email", "nombre", "apellido", "documento", "codarea", "celular"].forEach(id => {
		document.getElementById(id).addEventListener("input", verificarCamposPaso1);
	});
	document.getElementById("terminos").addEventListener("change", verificarCamposPaso1);

	// Paso 2: los campos existen desde el inicio aunque el form esté oculto
	["provincia", "ciudad", "direccion", "codpostal"].forEach(id => {
		document.getElementById(id).addEventListener("input", verificarCamposPaso2);
	});
	const btn2 = document.getElementById("btn-continuar-envio");
	btn2.disabled = true;

	// Paso 3
	["num-tarjeta", "titular", "vencimiento", "cvv", "dni-titular"].forEach(id => {
		document.getElementById(id).addEventListener("input", verificarCamposPaso3);
	});
	const btn3 = document.getElementById("btn-confirmar-compra");
	btn3.disabled = true;
});

cargarResumen();