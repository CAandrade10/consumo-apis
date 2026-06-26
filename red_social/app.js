const HANDLE = 'fcbarcelonabr.bsky.social'; // Puedes probar también con 'nasa.gov'
const contenedor = document.getElementById('perfil-contenedor');

async function obtenerDatosSociales() {
    const urlPerfil = `https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${HANDLE}`;
    const urlFeed = `https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=${HANDLE}&limit=1`;

    try {
        const [respuestaPerfil, respuestaFeed] = await Promise.all([
            fetch(urlPerfil),
            fetch(urlFeed)
        ]);

        // Si la API responde con un error (ej. usuario no existe)
        if (!respuestaPerfil.ok || !respuestaFeed.ok) {
            throw new Error(`Error de API: Perfil (${respuestaPerfil.status}) | Feed (${respuestaFeed.status})`);
        }

        const perfil = await respuestaPerfil.json();
        const feed = await respuestaFeed.json();

        // 1. Validar si existe el post de forma segura
        let textoPost = "Este usuario no ha publicado contenido aún.";
        let likes = 0;
        let reposts = 0;

        if (feed.feed && feed.feed.length > 0 && feed.feed[0].post) {
            const postObj = feed.feed[0].post;
            textoPost = postObj.record?.text || "Post sin texto (puede ser solo imagen).";
            likes = postObj.likeCount || 0;
            reposts = postObj.repostCount || 0;
        }

        // 2. Control total del Banner (si no tiene, usa un fondo azul plano)
        const bannerStyle = perfil.banner 
            ? `background-image: url('${perfil.banner}'); background-size: cover; background-position: center;` 
            : `background-color: #3b82f6;`;

        // 3. Renderizado seguro
        contenedor.innerHTML = `
            <div class="banner-container" style="${bannerStyle}"></div>
            
            <div class="profile-content">
                <img class="avatar" src="${perfil.avatar || 'https://via.placeholder.com/80'}" alt="Avatar">
                
                <div class="names">
                    <h2>${perfil.displayName || perfil.handle}</h2>
                    <p>@${perfil.handle}</p>
                </div>
                
                <p class="bio">${perfil.description || 'Sin biografía en su perfil.'}</p>
                
                <div class="stats-grid">
                    <div class="stat-item">
                        <span class="stat-num">${(perfil.postsCount || 0).toLocaleString()}</span>
                        <span class="stat-label">Posts</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-num">${(perfil.followersCount || 0).toLocaleString()}</span>
                        <span class="stat-label">Seguidores</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-num">${(perfil.followsCount || 0).toLocaleString()}</span>
                        <span class="stat-label">Seguidos</span>
                    </div>
                </div>
                
                <div class="latest-post">
                    <h4>Última actividad</h4>
                    <div class="post-box">
                        <p class="post-text">${textoPost}</p>
                        <div class="post-metrics">
                            <span class="metric">🔁 <b>${reposts}</b> Reposts</span>
                            <span class="metric">❤️ <b>${likes}</b> Likes</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

    } catch (error) {
        console.error("Detalles del error:", error);
        // Esto te mostrará el error real en la tarjeta para saber qué pasa
        contenedor.innerHTML = `
            <div style="padding: 30px; text-align: center; color: #ef4444;">
                <h3>⚠️ Ocurrió un error</h3>
                <p style="font-size: 0.9rem; color: #94a3b8;">${error.message}</p>
                <p style="font-size: 0.8rem; background: #0f172a; padding: 10px; border-radius: 6px; margin-top: 10px;">
                    Prueba abriendo la consola con F12 para ver más detalles.
                </p>
            </div>
        `;
    }
}

obtenerDatosSociales();