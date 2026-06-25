
const ToolsPerformanceRing = () => {
  return (
    <div className="container">
      <div className="container--item">

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", background: "#fff" }}>
          <div style={{ position: "relative", width: 280, height: 280 }}>

            <svg viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <defs>
                <filter id="fg" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="fo" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="fy" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              {/* Big lime green arc — left side */}
              <circle cx="140" cy="140" r="108" fill="none" stroke="#CCFF00" strokeWidth="24" strokeLinecap="round" strokeDasharray="244 679" strokeDashoffset="-377" filter="url(#fg)" />

              {/* Orange arc — top right */}
              <circle cx="140" cy="140" r="108" fill="none" stroke="#FF8C00" strokeWidth="22" strokeLinecap="round" strokeDasharray="122 679" strokeDashoffset="-641" filter="url(#fo)" />

              {/* Yellow arc — right */}
              <circle cx="140" cy="140" r="108" fill="none" stroke="#FFD700" strokeWidth="22" strokeLinecap="round" strokeDasharray="132 679" strokeDashoffset="-104" filter="url(#fy)" />

              {/* Small lime green arc — bottom */}
              <circle cx="140" cy="140" r="108" fill="none" stroke="#CCFF00" strokeWidth="22" strokeLinecap="round" strokeDasharray="85 679" strokeDashoffset="-264" filter="url(#fg)" />
            </svg>

            {/* Center text */}
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 14, color: "#aaa", lineHeight: 1.6 }}>Tools</span>
              <span style={{ fontSize: 14, color: "#aaa", lineHeight: 1.6 }}>Performance</span>
            </div>

            {/* Code icon — left, 9 o'clock */}
            <div style={{ position: "absolute", left: 32, top: 140, width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transform: "translate(-50%, -50%)", background: "radial-gradient(circle, #EEFF88, #CCFF00)", boxShadow: "0 0 16px 8px rgba(180,255,0,0.55)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3a5500" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
              </svg>
            </div>

            {/* Bulb icon — orange arc, top right */}
            <div style={{ position: "absolute", left: 220, top: 46, width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transform: "translate(-50%, -50%)", background: "radial-gradient(circle, #FFB347, #FF8C00)", boxShadow: "0 0 16px 8px rgba(255,140,0,0.55)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5a1f00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18h6M10 22h4M12 2a7 7 0 0 1 4 12.9V17H8v-2.1A7 7 0 0 1 12 2z" />
              </svg>
            </div>

            {/* Pen icon — yellow arc, bottom right */}
            <div style={{ position: "absolute", left: 224, top: 220, width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transform: "translate(-50%, -50%)", background: "radial-gradient(circle, #FFE566, #FFD700)", boxShadow: "0 0 16px 8px rgba(255,215,0,0.55)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5a3a00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
              </svg>
            </div>

          </div>
        </div>
      </div>
      <div className="container--item two">
        <div>
          <h1>blending aesthetic vision with user-centered strategies to <span>create digital experiences that engage and resonate deeply.</span></h1>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptas minima, excepturi dolor nemo nostrum nulla saepe amet placeat, dolorem eos accusantium temporibus dignissimos unde quos. Illum et velit molestiae alias magnam quam inventore dolores voluptatum, incidunt deleniti, omnis, praesentium vel?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium mollitia et pariatur eveniet asperiores expedita rem excepturi nam! Veniam voluptatum repudiandae recusandae debitis doloribus quis aperiam labore?</p>
          <button>about me</button>
        </div>
       </div>
    </div>
  );
};

export default ToolsPerformanceRing;