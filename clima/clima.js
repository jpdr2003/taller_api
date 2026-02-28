const boton = document.getElementById("btnBuscar");

boton.addEventListener("click", async () => {

    const ciudad = document.getElementById("ciudad").value;
    const apiKey = "1edd375abc253485f567828c26d738f2"; 

    try {
        const respuesta = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric`
        );

        if (!respuesta.ok) {
            throw new Error("Ciudad no encontrada");
        }

        const datos = await respuesta.json();

        document.getElementById("resultadoClima").innerHTML = `
            <h2>Clima en ${datos.name}</h2>
            <p>🌡️ Temperatura: ${datos.main.temp} °C</p>
            <p>☁️ Descripción: ${datos.weather[0].description}</p>
        `;

    } catch (error) {
        document.getElementById("resultadoClima").textContent =
            "❌ No se pudo obtener el clima. Revisa la ciudad o tu API key.";
        console.error(error);
    }

});