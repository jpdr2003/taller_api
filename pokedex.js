const boton = document.getElementById("btnBuscar");
const input = document.getElementById("pokemon");

boton.addEventListener("click", buscarPokemon);

/* buscar al presionar ENTER */
input.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        buscarPokemon();
    }
});

/* colores por tipo */
const coloresTipo = {
    fire: "#ff6b6b",
    water: "#4dabf7",
    grass: "#69db7c",
    electric: "#ffd43b",
    psychic: "#f06595",
    ice: "#99e9f2",
    dragon: "#845ef7",
    dark: "#343a40",
    fairy: "#faa2c1",
    normal: "#adb5bd",
    fighting: "#ff922b",
    flying: "#74c0fc",
    poison: "#b197fc",
    ground: "#e67700",
    rock: "#868e96",
    bug: "#94d82d",
    ghost: "#9775fa",
    steel: "#ced4da"
};

async function buscarPokemon(){

    const nombre = input.value.toLowerCase();

    const loader = document.getElementById("loader");
    const contenedor = document.getElementById("pokedex");

    loader.classList.remove("oculto");
    contenedor.innerHTML = "";

    try{

        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

        if(!respuesta.ok){
            throw new Error("No encontrado");
        }

        const datos = await respuesta.json();

        loader.classList.add("oculto");

        /* habilidades */
        let habilidades = "";
        datos.abilities.forEach(h => {
            habilidades += `<li>${h.ability.name}</li>`;
        });

        /* tipo principal */
        const tipo = datos.types[0].type.name;
        const color = coloresTipo[tipo] || "#ccc";

        contenedor.innerHTML = `
            <div class="card" style="background:${color}">
                
                <h2>${datos.name.toUpperCase()}</h2>

                <img src="${datos.sprites.other['official-artwork'].front_default}">

                <p><strong>Tipo:</strong> ${tipo}</p>
                <p><strong>Altura:</strong> ${datos.height}</p>
                <p><strong>Peso:</strong> ${datos.weight}</p>

                <h3>Habilidades</h3>
                <ul>${habilidades}</ul>

            </div>
        `;

    }catch(error){

        loader.classList.add("oculto");

        contenedor.innerHTML = `
            <p class="error">Pokémon no encontrado</p>
        `;
    }
}