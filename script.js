
    const resultado = document.getElementById("resultado");

    document.getElementById("buscador").addEventListener("input", function() {
      const pais = this.value;

      if (pais === "") {
        resultado.innerHTML = "";
        return;
      }

      fetch(`https://restcountries.com/v3.1/name/${pais}`)
        .then(res => res.json())
        .then(data => {
          mostrarPaises(data);
        })
        .catch(() => {
          resultado.innerHTML = "<p>No encontrado</p>";
        });
       
    });

    function mostrarPaises(paises) {
      resultado.innerHTML = "";

      paises.forEach(pais => {
        resultado.innerHTML += `
          <div class="pais">
            <h2>${pais.name.common}</h2>
            <img src="${pais.flags.png}">
            <p><b>Capital:</b> ${pais.capital}</p>
            <p><b>Población:</b> ${pais.population.toLocaleString()}</p>
            <p><b>Región:</b> ${pais.region}</p>
          </div>
        `;
      });
    }
 
