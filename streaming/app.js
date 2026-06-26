// Configuración de la API
const API_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MGVlNjk5Nzk4ODFkNjVmZmYzN2Q4NDMwODI2NDliMiIsIm5iZiI6MTc4MTcyMzAxMy40NzUwMDAxLCJzdWIiOiI2YTMyZWY4NWZiY2IyMjY4ZDNhZWM1ZDYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.LJ_6LwdAQPN4cXOftOzXXzfDcMD8C7EMt5rfrzwtDR4';
const contenedor = document.getElementById('catalogo');

async function cargarCatalogo() {
    const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=es-MX&page=1&sort_by=popularity.desc';
    
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${API_TOKEN}`
        }
    };

    try {
        const response = await fetch(url, options);
        const data = await response.json();
        const peliculas = data.results.slice(0, 8); 

        peliculas.forEach(pelicula => {
            const posterUrl = `https://image.tmdb.org/t/p/w500${pelicula.poster_path}`;
            
            const card = document.createElement('div');
            card.classList.add('movie-card');
            card.innerHTML = `
                <img src="${posterUrl}" alt="${pelicula.title}">
                <div class="movie-info">
                    <h3>${pelicula.title}</h3>
                    <p>${pelicula.overview.substring(0, 100)}...</p>
                </div>
            `;
            contenedor.appendChild(card);
        });
    } catch (error) {
        console.error('Error al consultar la API:', error);
        contenedor.innerHTML = '<p>Error al cargar el catálogo.</p>';
    }
}

// Ejecutar al cargar la página
cargarCatalogo();