async function cargarGaleria() {

    const url = "https://picsum.photos/v2/list?limit=10";

    try {

        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        const galeria = document.getElementById("galeria");

        galeria.innerHTML = "";

        datos.forEach(foto => {

            galeria.innerHTML += `
                <div class="card">
                    <img src="${foto.download_url}" alt="imagen">
                    <p>Autor: ${foto.author}</p>
                    <p>ID: ${foto.id}</p>
                </div>
            `;

        });

    } catch(error){
        console.log("Error:", error);
    }

}

cargarGaleria();