function encriptar() {
    const mensaje = document.getElementById('mensaje').value;
    const llave = document.getElementById('mapacheFurtivo').value;

    if (!mensaje || !llave) return alert("Falta mensaje o llave");

    const resultadoCifrado = CryptoJS.AES.encrypt(mensaje, llave).toString();

    const mostrar = document.getElementById('pantalla-resultado');
    mostrar.innerText = resultadoCifrado;
    mostrar.style.color = "yellow";
}

function desencriptar() {
    const mensajeCifrado = document.getElementById('mensaje').value;
    const llave = document.getElementById('mapacheFurtivo').value;

    try {
        const bytes = CryptoJS.AES.decrypt(mensajeCifrado, llave);
        const original = bytes.toString(CryptoJS.enc.Utf8);

        const pantalla = document.getElementById('pantalla-resultado');
        
        if (original) {
            pantalla.innerText = original;
            pantalla.style.color = "green";
        } else {
            pantalla.innerText = "Llave incorrecta";
            pantalla.style.color = "red";
        }
    } catch (e) {
        alert("Error al desencriptar");
    }
}