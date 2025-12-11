function abrirModal(url) {
    const modal = document.getElementById("modal");
    const container = document.getElementById("modal-content-container");
    modal.style.display = "block";

    container.innerHTML = "";

    const ext = url.split('.').pop().toLowerCase();

    if (ext === "pdf") {
        const iframe = document.createElement("iframe");
        iframe.src = url;
        iframe.style.width = "100%";
        iframe.style.height = "90vh";
        iframe.style.border = "none";
        container.appendChild(iframe);
    } 
    else if (["jpg","jpeg","png","gif"].includes(ext)) {
        const img = document.createElement("img");
        img.src = url;
        img.style.width = "100%";
        img.style.height = "90vh";
        img.style.objectFit = "contain";
        container.appendChild(img);
    } 
    else {
        container.innerHTML = "<p>Archivo no soportado.</p>";
    }
}

function cerrarModal() {
    const modal = document.getElementById("modal");
    const container = document.getElementById("modal-content-container");
    modal.style.display = "none";
    container.innerHTML = "";
}
