import React, { useEffect, useState } from "react";

// Netflix-like single-file React component (JavaScript).
// FIXED: removed any use of `process.env.PUBLIC_URL` which causes `ReferenceError: process is not defined`
// Approach used here:
//  - Use simple relative URLs that point to files in `/public/images/...` (when running a CRA or similar dev server).
//  - Preload local images with the browser Image() object and fall back to a remote URL when the local file is not found.
//  - This keeps the component safe to run in browser-only / sandboxed environments.
//
// To use local images: place your images in the `public/images` folder with the names used below
// (or update the paths in the `recommendations` array and `heroCandidates`).

export default function NetflixClone() {
  const heroCandidates = {
    local: "/images/la-casa-de-papel.jpg",
    fallback:
      "https://images.unsplash.com/photo-1542206395-9feb3edaa68f?auto=format&fit=crop&w=1600&q=80",
  };

  const recommendations = [
    {
      id: 1,
      title: "Élite",
      local: "/images/elite.jpg",
      fallback:
        "https://images.unsplash.com/photo-1517604931442-7d823d6f40f7?auto=format&fit=crop&w=600&q=60",
    },
    {
      id: 2,
      title: "El Irlandés",
      local: "/images/el-irlandes.jpg",
      fallback:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=60",
    },
    {
      id: 3,
      title: "Chicas del Cable",
      local: "/images/chicas-del-cable.jpg",
      fallback:
        "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=600&q=60",
    },
    {
      id: 4,
      title: "The Witcher",
      local: "/images/the-witcher.jpg",
      fallback:
        "https://images.unsplash.com/photo-1542206395-9feb3edaa68f?auto=format&fit=crop&w=600&q=60",
    },
    {
      id: 5,
      title: "Klaus",
      local: "/images/klaus.jpg",
      fallback:
        "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=600&q=60",
    },
    {
      id: 6,
      title: "La Casa — Extra",
      local: "/images/la-casa-extra.jpg",
      fallback:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=60",
    },
  ];

  // state for the hero and the recommendations resolved image urls
  const [heroSrc, setHeroSrc] = useState(heroCandidates.fallback);
  const [recSrcMap, setRecSrcMap] = useState(() => {
    const init = {};
    recommendations.forEach((r) => (init[r.id] = r.fallback));
    return init;
  });

  useEffect(() => {
    // Preload hero local image; if it exists, use it, otherwise keep fallback
    const heroImg = new Image();
    heroImg.src = heroCandidates.local;
    heroImg.onload = () => setHeroSrc(heroCandidates.local);
    heroImg.onerror = () => setHeroSrc(heroCandidates.fallback);

    // Preload recommendation images and update recSrcMap when they load or fail
    recommendations.forEach((r) => {
      const img = new Image();
      img.src = r.local;
      img.onload = () =>
        setRecSrcMap((prev) => {
          if (prev[r.id] === r.local) return prev;
          return { ...prev, [r.id]: r.local };
        });
      img.onerror = () =>
        setRecSrcMap((prev) => {
          if (prev[r.id] === r.fallback) return prev;
          return { ...prev, [r.id]: r.fallback };
        });
    });

    // no cleanup necessary for Image objects
  }, []);

  return (
    <div className="netflix-root">
      <header className="nav">
        <div className="brand">NETFLIX</div>
        <nav className="menu">
          <a>Inicio</a>
          <a>Series TV</a>
          <a>Películas</a>
          <a>Añadido recientemente</a>
          <a>Mi lista</a>
        </nav>
        <div className="icons">{/* placeholder for search/profile */}</div>
      </header>

      <main>
        <section
          className="hero"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.9)), url(${heroSrc})`,
          }}
        >
          <div className="hero-content">
            <h1 className="hero-title">La Casa de Papel</h1>
            <p className="hero-desc">
              Ocho atracadores toman rehenes en la Fábrica Nacional de Moneda y Timbre
              española. Desde el encierro, su líder manipula a la policía para llevar a
              cabo un ambicioso plan.
            </p>
          </div>
        </section>

        <section className="recs">
          <h2>Recomendaciones para ti</h2>
          <div className="recs-row">
            {recommendations.map((m) => (
              <article key={m.id} className="card">
                <div
                  className="card-thumb"
                  style={{ backgroundImage: `url(${recSrcMap[m.id] || m.fallback})` }}
                >
                  <div className="n-badge">N</div>
                </div>
                <div className="card-title">{m.title}</div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <style>{`
        :root{--bg:#0b0b0b;--card-w:160px}
        *{box-sizing:border-box}
        body,html,#root{height:100%;margin:0}
        .netflix-root{min-height:100vh;background:var(--bg);color:#fff;font-family:Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial}
        .nav{display:flex;align-items:center;justify-content:space-between;padding:18px 40px;background:linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0));position:sticky;top:0;z-index:5}
        .brand{color:#e50914;font-weight:800;letter-spacing:2px}
        .menu{display:flex;gap:18px;font-size:14px;opacity:0.95}
        .menu a{cursor:default}

        .hero{height:420px;background-size:cover;background-position:center;display:flex;align-items:flex-end}
        .hero-content{padding:40px;max-width:900px}
        .hero-title{font-size:48px;margin:0 0 12px;font-weight:800;letter-spacing:1px}
        .hero-desc{max-width:60%;color:rgba(255,255,255,0.9)}

        .recs{padding:28px 40px}
        .recs h2{margin:0 0 12px;font-size:18px;color:rgba(255,255,255,0.9)}
        .recs-row{display:flex;gap:12px;overflow-x:auto;padding-bottom:12px}
        .recs-row::-webkit-scrollbar{height:8px}
        .recs-row::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.08);border-radius:8px}

        .card{width:var(--card-w);flex:0 0 var(--card-w);cursor:default}
        .card-thumb{height:90px;background-size:cover;background-position:center;border-radius:4px;position:relative;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.5)}
        .n-badge{position:absolute;left:6px;top:6px;background:#e50914;color:#fff;font-weight:700;padding:3px 6px;border-radius:3px;font-size:12px}
        .card-title{margin-top:8px;font-size:13px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}

        /* responsive */
        @media(min-width:900px){
          .card-thumb{height:140px}
          :root{--card-w:200px}
        }
      `}</style>
    </div>
  );
}
