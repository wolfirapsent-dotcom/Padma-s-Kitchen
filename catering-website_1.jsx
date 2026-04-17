import { useState, useEffect, useRef } from "react";

// ── INITIAL DATA ────────────────────────────────────────────────
const INITIAL_MENU = [
  { id: 1, name: "Chicken Chettinad Biriyani", desc: "Bold Chettinad spices, tender chicken, slow-cooked to perfection", price: 260, category: "Rice & Biriyani", tag: "Non-Veg", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80", featured: true },
  { id: 2, name: "Vegetable Biriyani", desc: "Fragrant basmati rice with garden vegetables & aromatic whole spices", price: 180, category: "Rice & Biriyani", tag: "Veg", img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80", featured: false },
  { id: 3, name: "Kerala Fish Curry", desc: "Fresh fish in coconut milk & raw mango, slow cooked in a clay pot", price: 280, category: "Curries", tag: "Non-Veg", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80", featured: true },
  { id: 4, name: "Sambar & Rasam Combo", desc: "Classic lentil soup with tamarind, tomatoes, and toor dal", price: 80, category: "Curries", tag: "Veg", img: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=500&q=80", featured: false },
  { id: 5, name: "Set Dosa", desc: "Soft, fluffy dosas with fresh coconut chutney & sambar", price: 90, category: "Breads & Tiffin", tag: "Veg", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=80", featured: true },
  { id: 6, name: "Appam with Coconut Stew", desc: "Lacy rice hoppers paired with creamy Kerala vegetable coconut stew", price: 110, category: "Breads & Tiffin", tag: "Veg", img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=500&q=80", featured: false },
  { id: 7, name: "Paal Payasam", desc: "Slow-cooked rice pudding in full-cream milk with cardamom & saffron", price: 95, category: "Sweets", tag: "Veg", img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500&q=80", featured: true },
  { id: 8, name: "Kesari Halwa", desc: "Golden semolina halwa with saffron, cashews and golden raisins", price: 75, category: "Sweets", tag: "Veg", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&q=80", featured: false },
];

const INITIAL_ENQUIRIES = [
  { id: 1, name: "Sunitha R.", email: "sunitha@email.com", phone: "+91 98765 11111", event: "Wedding", guests: 300, date: "2025-06-15", package: "Platinum", status: "Confirmed", message: "Need full sadhya setup with banana leaves." },
  { id: 2, name: "Mohan K.", email: "mohan@corp.com", phone: "+91 98765 22222", event: "Corporate", guests: 150, date: "2025-05-20", package: "Gold", status: "Pending", message: "Live dosa counter required." },
  { id: 3, name: "Priya V.", email: "priya@email.com", phone: "+91 98765 33333", event: "Housewarming", guests: 60, date: "2025-05-30", package: "Silver", status: "New", message: "Vegetarian only. Kerala style preferred." },
];

const CATEGORIES = ["Rice & Biriyani", "Curries", "Breads & Tiffin", "Sweets", "Beverages", "Starters"];
const TAGS = ["Veg", "Non-Veg", "Vegan", "Special"];

// ── STYLES ───────────────────────────────────────────────────────
const G = {
  rust: "#8B3A0F", gold: "#C8861A", goldL: "#F5D98B", deep: "#1A0A00",
  cream: "#FDF6EC", green: "#2D5016", greenS: "#E8F0DC",
  text: "#2C1810", muted: "#7A5C48", border: "rgba(200,134,26,0.18)",
  white: "#FFFFFF", red: "#DC2626", blue: "#1D4ED8",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{font-family:'DM Sans',sans-serif;background:${G.cream};color:${G.text};overflow-x:hidden;}
  ::-webkit-scrollbar{width:6px;}
  ::-webkit-scrollbar-track{background:${G.cream};}
  ::-webkit-scrollbar-thumb{background:${G.gold};border-radius:3px;}
  input,select,textarea{font-family:'DM Sans',sans-serif;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:none;}}
  @keyframes slideIn{from{opacity:0;transform:translateX(30px);}to{opacity:1;transform:none;}}
  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.5;}}
  @keyframes spin{to{transform:rotate(360deg);}}
  .fadeUp{animation:fadeUp 0.5s ease forwards;}
  .spin{animation:spin 1s linear infinite;}
`;

// ── TINY UI COMPONENTS ──────────────────────────────────────────
const Badge = ({ children, color = G.green, bg = G.greenS }) => (
  <span style={{ background: bg, color, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 50, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{children}</span>
);

const Btn = ({ children, onClick, variant = "primary", size = "md", style: s = {}, disabled }) => {
  const styles = {
    primary: { background: G.rust, color: "#fff", border: "none" },
    outline: { background: "transparent", color: G.rust, border: `1.5px solid ${G.rust}` },
    ghost: { background: "transparent", color: G.muted, border: `1px solid ${G.border}` },
    danger: { background: G.red, color: "#fff", border: "none" },
    gold: { background: G.gold, color: G.deep, border: "none" },
  };
  const sizes = { sm: { padding: "6px 14px", fontSize: 13 }, md: { padding: "10px 22px", fontSize: 14 }, lg: { padding: "14px 30px", fontSize: 16 } };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...styles[variant], ...sizes[size], borderRadius: 50, fontFamily: "'DM Sans',sans-serif", fontWeight: 500, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.6 : 1, transition: "all 0.18s", display: "inline-flex", alignItems: "center", gap: 6, ...s }}>
      {children}
    </button>
  );
};

const Input = ({ label, value, onChange, type = "text", placeholder, required, style: s = {} }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: G.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{label}{required && <span style={{ color: G.red }}>*</span>}</label>}
    <input type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
      style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${G.border}`, borderRadius: 10, fontSize: 14, color: G.text, background: G.white, outline: "none", transition: "border-color 0.2s", ...s }}
      onFocus={e => e.target.style.borderColor = G.rust} onBlur={e => e.target.style.borderColor = G.border} />
  </div>
);

const Select = ({ label, value, onChange, options, required }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: G.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{label}{required && <span style={{ color: G.red }}>*</span>}</label>}
    <select value={value} onChange={onChange} required={required}
      style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${G.border}`, borderRadius: 10, fontSize: 14, color: G.text, background: G.white, outline: "none" }}>
      <option value="">Select...</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

const Toast = ({ msg, type }) => msg ? (
  <div style={{ position: "fixed", bottom: 32, right: 32, background: type === "error" ? G.red : G.deep, color: "#fff", padding: "12px 22px", borderRadius: 12, fontSize: 14, fontWeight: 500, zIndex: 9999, animation: "fadeUp 0.3s ease", boxShadow: "0 8px 30px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", gap: 10 }}>
    <span>{type === "error" ? "⚠️" : "✅"}</span>{msg}
  </div>
) : null;

const Modal = ({ open, onClose, title, children }) => !open ? null : (
  <div style={{ position: "fixed", inset: 0, background: "rgba(26,10,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={e => e.target === e.currentTarget && onClose()}>
    <div style={{ background: G.white, borderRadius: 20, padding: 32, width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto", animation: "fadeUp 0.3s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, color: G.deep }}>{title}</h3>
        <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: G.muted }}>✕</button>
      </div>
      {children}
    </div>
  </div>
);

// ── NAV ─────────────────────────────────────────────────────────
const Nav = ({ page, setPage, isAdmin, menuCount }) => {
  const [mob, setMob] = useState(false);
  const links = ["Home", "Menu", "Packages", "Contact"];
  return (
    <>
      <style>{css}</style>
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 500, background: "rgba(253,246,236,0.97)", borderBottom: `1px solid ${G.border}`, height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 5%", backdropFilter: "blur(10px)" }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: G.rust, cursor: "pointer", fontWeight: 600 }} onClick={() => setPage("Home")}>
          Amma's <span style={{ color: G.gold, fontStyle: "italic" }}>Kitchen</span>
        </div>
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {links.map(l => (
            <button key={l} onClick={() => setPage(l)} style={{ background: "none", border: "none", fontSize: 14, fontWeight: 500, color: page === l ? G.rust : G.muted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", borderBottom: page === l ? `2px solid ${G.rust}` : "2px solid transparent", paddingBottom: 2, transition: "all 0.2s" }}>{l}</button>
          ))}
          {isAdmin && (
            <button onClick={() => setPage("Admin")} style={{ background: page === "Admin" ? G.deep : "transparent", color: page === "Admin" ? G.goldL : G.deep, border: `1.5px solid ${G.deep}`, borderRadius: 50, padding: "7px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
              ⚙️ Admin
            </button>
          )}
          <Btn onClick={() => setPage("Contact")} size="sm">Book Now</Btn>
        </div>
      </nav>
    </>
  );
};

// ── HOME PAGE ───────────────────────────────────────────────────
const Home = ({ setPage, menu }) => {
  const featured = menu.filter(i => i.featured).slice(0, 3);
  return (
    <div style={{ paddingTop: 64 }}>
      {/* HERO */}
      <section style={{ minHeight: "92vh", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", padding: "80px 6% 60px", gap: 60, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(200,134,26,0.07) 0%,transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -60, left: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle,rgba(139,58,15,0.05) 0%,transparent 70%)", pointerEvents: "none" }} />
        <div className="fadeUp">
          <div style={{ display: "inline-block", background: G.greenS, color: G.green, fontSize: 12, fontWeight: 500, padding: "6px 16px", borderRadius: 50, letterSpacing: 1, textTransform: "uppercase", marginBottom: 22 }}>🌿 Authentic South Indian Catering</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(40px,5vw,64px)", lineHeight: 1.1, color: G.deep, marginBottom: 22 }}>
            Taste of <em style={{ color: G.rust, fontStyle: "italic" }}>Tradition</em>,<br />Joy of Every<br />Celebration
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.8, color: G.muted, marginBottom: 36, maxWidth: 440, fontWeight: 300 }}>
            From grand weddings to intimate gatherings, we bring the rich flavors of Tamil Nadu, Kerala & Andhra right to your table — made fresh, served with love.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 48 }}>
            <Btn onClick={() => setPage("Menu")} size="lg">Explore Our Menu</Btn>
            <Btn onClick={() => setPage("Contact")} variant="outline" size="lg">Get a Quote</Btn>
          </div>
          <div style={{ display: "flex", gap: 40, paddingTop: 32, borderTop: `1px solid ${G.border}` }}>
            {[["500+", "Events Catered"], ["12+", "Years Experience"], ["98%", "Happy Clients"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 30, color: G.rust, fontWeight: 700 }}>{n}</div>
                <div style={{ fontSize: 11, color: G.muted, textTransform: "uppercase", letterSpacing: 0.7, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "210px 210px", gap: 12, borderRadius: 24, overflow: "hidden" }}>
          {[
            { label: "Grand Thali", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&q=80", span: "1 / 1 / 3 / 2" },
            { label: "Biriyani", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80" },
            { label: "Desserts", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80" },
          ].map(({ label, img, span }) => (
            <div key={label} style={{ gridArea: span, borderRadius: 16, backgroundImage: `url(${img})`, backgroundSize: "cover", backgroundPosition: "center", display: "flex", alignItems: "flex-end", padding: 14, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(26,10,0,0.6) 0%,transparent 55%)" }} />
              <span style={{ position: "relative", zIndex: 1, color: "#fff", fontSize: 13, fontWeight: 500, textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section style={{ padding: "80px 6%", background: G.white }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
          <div>
            <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.2, color: G.gold, fontWeight: 500, marginBottom: 10 }}>Chef's Pick</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(28px,4vw,40px)", color: G.deep }}>Featured Dishes</h2>
          </div>
          <Btn onClick={() => setPage("Menu")} variant="outline">View Full Menu →</Btn>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 24 }}>
          {featured.map(item => <MenuCard key={item.id} item={item} />)}
        </div>
      </section>

      {/* WHY US */}
      <section style={{ padding: "80px 6%", background: G.deep }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.2, color: G.goldL, fontWeight: 500, marginBottom: 10 }}>Why Choose Us</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(28px,4vw,40px)", color: "#fff" }}>The Amma's Kitchen Difference</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 28 }}>
          {[
            { icon: "🌿", title: "100% Fresh", desc: "Every dish prepared fresh on the day of your event. No pre-cooked food, ever." },
            { icon: "👨‍🍳", title: "Expert Chefs", desc: "Trained in traditional South Indian cooking with decades of experience." },
            { icon: "🍃", title: "Pure Ingredients", desc: "Authentic spices sourced directly from Kerala and Tamil Nadu." },
            { icon: "⭐", title: "End-to-End Service", desc: "Setup, live cooking, serving, and full cleanup. You relax, we handle it all." },
          ].map(({ icon, title, desc }) => (
            <div key={title} style={{ background: "rgba(255,255,255,0.05)", border: `1px solid rgba(200,134,26,0.2)`, borderRadius: 18, padding: "28px 24px", transition: "border-color 0.25s" }}>
              <div style={{ fontSize: 32, marginBottom: 14 }}>{icon}</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: G.goldL, marginBottom: 10 }}>{title}</h3>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, fontWeight: 300 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 6%", background: G.cream, textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(28px,4vw,44px)", color: G.deep, marginBottom: 16 }}>Ready to Plan Your Event?</h2>
        <p style={{ fontSize: 16, color: G.muted, marginBottom: 36, fontWeight: 300 }}>Get a free custom quote within 24 hours. We cater 50 to 5,000 guests.</p>
        <Btn onClick={() => setPage("Contact")} size="lg" style={{ background: G.rust }}>Send an Enquiry 🌿</Btn>
      </section>

      {/* FOOTER */}
      <footer style={{ background: G.deep, color: "rgba(255,255,255,0.55)", padding: "40px 6% 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 32, marginBottom: 32 }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: G.goldL, marginBottom: 10, fontWeight: 600 }}>Amma's <span style={{ fontStyle: "italic", color: G.gold }}>Kitchen</span></div>
            <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 220 }}>Authentic South Indian catering since 2012. Chennai · Bengaluru · Kochi</p>
          </div>
          {[["Quick Links", ["Home", "Menu", "Packages", "Contact"]], ["Contact", ["+91 98765 43210", "hello@ammaskitchen.in", "Mon–Sat · 9am–7pm"]]].map(([h, items]) => (
            <div key={h}>
              <div style={{ color: "#fff", fontWeight: 500, fontSize: 14, marginBottom: 14 }}>{h}</div>
              {items.map(i => <div key={i} style={{ fontSize: 13, marginBottom: 8 }}>{i}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 20, fontSize: 13, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <span>© 2025 Amma's Kitchen. All rights reserved.</span>
          <span>Made with ❤️ & spice</span>
        </div>
      </footer>
    </div>
  );
};

// ── MENU CARD ────────────────────────────────────────────────────
const MenuCard = ({ item, adminMode, onDelete, onEdit }) => (
  <div style={{ border: `1px solid ${G.border}`, borderRadius: 18, overflow: "hidden", background: G.cream, transition: "transform 0.2s,box-shadow 0.2s", position: "relative" }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 14px 40px rgba(139,58,15,0.13)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
    <div style={{ height: 180, backgroundImage: `url(${item.img})`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: 12, right: 12 }}>
        <Badge color={item.tag === "Veg" ? G.green : "#9A3412"} bg={item.tag === "Veg" ? G.greenS : "#FEF3C7"}>
          {item.tag === "Veg" ? "🌿" : "🍖"} {item.tag}
        </Badge>
      </div>
      {item.featured && <div style={{ position: "absolute", top: 12, left: 12 }}><Badge color={G.gold} bg="rgba(26,10,0,0.7)">⭐ Featured</Badge></div>}
      {adminMode && (
        <div style={{ position: "absolute", bottom: 10, right: 10, display: "flex", gap: 6 }}>
          <button onClick={() => onEdit(item)} style={{ background: G.gold, border: "none", color: G.deep, padding: "5px 12px", borderRadius: 50, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Edit</button>
          <button onClick={() => onDelete(item.id)} style={{ background: G.red, border: "none", color: "#fff", padding: "5px 12px", borderRadius: 50, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Delete</button>
        </div>
      )}
    </div>
    <div style={{ padding: "16px 18px" }}>
      <div style={{ fontSize: 12, color: G.gold, fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{item.category}</div>
      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: G.deep, marginBottom: 6 }}>{item.name}</div>
      <div style={{ fontSize: 13, color: G.muted, lineHeight: 1.5, marginBottom: 14, minHeight: 38 }}>{item.desc}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: G.rust, fontWeight: 700 }}>
          ₹{item.price} <span style={{ fontFamily: "'DM Sans'", fontSize: 12, color: G.muted, fontWeight: 400 }}>/serving</span>
        </div>
      </div>
    </div>
  </div>
);

// ── MENU PAGE ────────────────────────────────────────────────────
const MenuPage = ({ menu }) => {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const cats = ["All", ...CATEGORIES.filter(c => menu.some(m => m.category === c))];
  const filtered = menu.filter(m => (cat === "All" || m.category === cat) && (m.name.toLowerCase().includes(search.toLowerCase()) || m.desc.toLowerCase().includes(search.toLowerCase())));

  return (
    <div style={{ paddingTop: 64 }}>
      <div style={{ background: G.deep, padding: "60px 6% 48px", textAlign: "center" }}>
        <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.2, color: G.goldL, fontWeight: 500, marginBottom: 10 }}>Our Menu</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(32px,5vw,52px)", color: "#fff", marginBottom: 16 }}>Dishes from the Heart of South India</h1>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.6)", fontWeight: 300 }}>Every dish tells a story of tradition, spice, and love.</p>
        <div style={{ marginTop: 32, maxWidth: 400, margin: "32px auto 0" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Search dishes..." style={{ width: "100%", padding: "12px 18px", borderRadius: 50, border: "none", fontSize: 14, outline: "none", background: "rgba(255,255,255,0.1)", color: "#fff", backdropFilter: "blur(6px)" }} />
        </div>
      </div>
      <div style={{ padding: "32px 6% 0", background: G.white }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{ border: cat === c ? "none" : `1.5px solid ${G.border}`, background: cat === c ? G.rust : "transparent", color: cat === c ? "#fff" : G.muted, padding: "8px 20px", borderRadius: 50, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "all 0.2s" }}>{c}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: "36px 6% 80px", background: G.white }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: G.muted }}>No dishes found. Try a different search or category.</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", gap: 24 }}>
            {filtered.map(item => <MenuCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </div>
  );
};

// ── PACKAGES PAGE ────────────────────────────────────────────────
const Packages = ({ setPage }) => {
  const pkgs = [
    { name: "Silver", sub: "Up to 50 guests", price: 350, items: ["Sambar Rice + Rasam Rice", "2 Vegetable Curries", "Papad, Pickle & Curd", "Payasam Dessert", "Basic setup included"], popular: false },
    { name: "Gold", sub: "50–300 guests", price: 550, items: ["Biriyani + 2 Rice Varieties", "4 Curries (Veg + Non-Veg)", "Appam, Dosa, Idiyappam", "3 Sweets incl. Halwa", "Live Dosa Counter", "Full setup & service staff"], popular: true },
    { name: "Platinum", sub: "300+ guests", price: 850, items: ["Full Grand Sadhya (20+ items)", "Live cooking stations", "Unlimited Biriyani varieties", "5 Desserts + Ice Cream", "Custom menu curation", "Décor & banana leaf setup", "Dedicated event manager"], popular: false },
  ];
  return (
    <div style={{ paddingTop: 64 }}>
      <section style={{ background: G.deep, padding: "70px 6% 80px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.2, color: G.goldL, fontWeight: 500, marginBottom: 10 }}>Catering Packages</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(30px,5vw,50px)", color: "#fff", marginBottom: 14 }}>Choose Your Perfect Package</h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.6)", fontWeight: 300 }}>Every package includes setup, serving & cleanup. Fully customizable.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24, maxWidth: 1000, margin: "0 auto" }}>
          {pkgs.map(pkg => (
            <div key={pkg.name} style={{ border: `1px solid ${pkg.popular ? G.gold : "rgba(200,134,26,0.2)"}`, borderRadius: 22, padding: "34px 28px", background: pkg.popular ? "rgba(200,134,26,0.1)" : "rgba(255,255,255,0.04)", position: "relative", transition: "all 0.25s" }}>
              {pkg.popular && <div style={{ position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)", background: G.gold, color: G.deep, fontSize: 11, fontWeight: 700, padding: "4px 18px", borderRadius: 50, whiteSpace: "nowrap" }}>⭐ Most Popular</div>}
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, color: G.goldL, marginBottom: 4 }}>{pkg.name}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 22 }}>{pkg.sub}</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 40, color: "#fff", marginBottom: 24 }}>₹{pkg.price} <span style={{ fontFamily: "'DM Sans'", fontSize: 15, fontWeight: 300, color: "rgba(255,255,255,0.5)" }}>/person</span></div>
              <ul style={{ listStyle: "none", marginBottom: 28, display: "flex", flexDirection: "column", gap: 10 }}>
                {pkg.items.map(item => (
                  <li key={item} style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: G.gold, fontWeight: 700 }}>✓</span> {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => setPage("Contact")} style={{ width: "100%", padding: 13, borderRadius: 50, border: `1.5px solid ${G.gold}`, background: pkg.popular ? G.gold : "transparent", color: pkg.popular ? G.deep : G.gold, fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>
                Enquire for {pkg.name}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// ── CONTACT PAGE ────────────────────────────────────────────────
const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", event: "", guests: "", date: "", package: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  };

  if (submitted) return (
    <div style={{ paddingTop: 64, minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: G.cream }}>
      <div style={{ textAlign: "center", animation: "fadeUp 0.5s ease" }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 36, color: G.deep, marginBottom: 14 }}>Enquiry Sent!</h2>
        <p style={{ fontSize: 16, color: G.muted, fontWeight: 300 }}>We'll get back to you within 24 hours with a custom quote.</p>
        <Btn onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", event: "", guests: "", date: "", package: "", message: "" }); }} style={{ marginTop: 28 }}>Send Another Enquiry</Btn>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: 64 }}>
      <div style={{ background: G.deep, padding: "60px 6% 48px", textAlign: "center" }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(30px,5vw,48px)", color: "#fff", marginBottom: 12 }}>Let's Plan Your Event</h1>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.6)", fontWeight: 300 }}>Fill out the form and we'll be in touch within 24 hours.</p>
      </div>
      <section style={{ padding: "60px 6%", display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 60, alignItems: "start", maxWidth: 1100, margin: "0 auto" }}>
        <div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 30, color: G.deep, marginBottom: 14 }}>Get in Touch</h2>
          <p style={{ fontSize: 15, color: G.muted, lineHeight: 1.7, fontWeight: 300, marginBottom: 32 }}>No event is too big or small. We customize every menu to suit your occasion perfectly.</p>
          {[["📞", "+91 98765 43210"], ["✉️", "hello@ammaskitchen.in"], ["📍", "Chennai · Bengaluru · Kochi"], ["🕐", "Mon–Sat · 9am–7pm"]].map(([icon, val]) => (
            <div key={val} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18, fontSize: 15, color: G.text }}>
              <div style={{ width: 40, height: 40, background: G.rust, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon}</div>
              {val}
            </div>
          ))}
        </div>
        <div style={{ background: G.white, borderRadius: 20, padding: "36px 32px", border: `1px solid ${G.border}` }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Input label="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Ravi Kumar" required />
            <Input label="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98xxx xxxxx" required />
          </div>
          <Input label="Email Address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} type="email" placeholder="you@email.com" required />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Select label="Event Type" value={form.event} onChange={e => setForm({ ...form, event: e.target.value })} options={["Wedding", "Reception", "Corporate", "Birthday", "Housewarming", "Religious Function", "Other"]} />
            <Select label="Package" value={form.package} onChange={e => setForm({ ...form, package: e.target.value })} options={["Silver", "Gold", "Platinum", "Not sure yet"]} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Input label="Event Date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} type="date" />
            <Input label="No. of Guests" value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} type="number" placeholder="e.g. 150" />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: G.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>Special Requests</label>
            <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Dietary requirements, special dishes, venue details…" style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${G.border}`, borderRadius: 10, fontSize: 14, color: G.text, background: G.white, outline: "none", resize: "vertical", minHeight: 90, fontFamily: "'DM Sans',sans-serif" }} />
          </div>
          <Btn onClick={handleSubmit} disabled={loading || !form.name || !form.email || !form.phone} style={{ width: "100%", justifyContent: "center", borderRadius: 12, padding: "14px" }} size="lg">
            {loading ? "Sending…" : "Send Enquiry 🌿"}
          </Btn>
        </div>
      </section>
    </div>
  );
};

// ── ADMIN LOGIN ──────────────────────────────────────────────────
const AdminLogin = ({ onLogin }) => {
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState("");
  const handle = () => { if (u === "admin" && p === "admin123") { onLogin(); } else setErr("Invalid credentials. Try admin / admin123"); };
  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: G.deep, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: G.white, borderRadius: 24, padding: "44px 40px", width: "100%", maxWidth: 400, animation: "fadeUp 0.4s ease" }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, color: G.deep, marginBottom: 6, fontWeight: 700 }}>⚙️ Admin Login</div>
        <p style={{ fontSize: 14, color: G.muted, marginBottom: 28 }}>Access the Amma's Kitchen dashboard</p>
        <Input label="Username" value={u} onChange={e => setU(e.target.value)} placeholder="admin" />
        <Input label="Password" value={p} onChange={e => setP(e.target.value)} type="password" placeholder="••••••••" />
        {err && <div style={{ background: "#FEF2F2", color: G.red, padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 16 }}>{err}</div>}
        <Btn onClick={handle} style={{ width: "100%", justifyContent: "center", borderRadius: 10, padding: 14 }} size="lg">Sign In →</Btn>
        <p style={{ fontSize: 12, color: G.muted, marginTop: 16, textAlign: "center" }}>Demo credentials: admin / admin123</p>
      </div>
    </div>
  );
};

// ── ADMIN DASHBOARD ──────────────────────────────────────────────
const AdminDashboard = ({ menu, setMenu, enquiries, setEnquiries, onLogout }) => {
  const [tab, setTab] = useState("overview");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [delConfirm, setDelConfirm] = useState(null);
  const [catFilter, setCatFilter] = useState("All");

  const showToast = (msg, type = "success") => { setToast({ msg, type }); setTimeout(() => setToast(null), 2800); };

  const emptyItem = { name: "", desc: "", price: "", category: "", tag: "Veg", img: "", featured: false };
  const [form, setForm] = useState(emptyItem);

  const openAdd = () => { setForm(emptyItem); setEditItem(null); setShowModal(true); };
  const openEdit = (item) => { setForm({ ...item, price: String(item.price) }); setEditItem(item); setShowModal(true); };

  const saveItem = () => {
    if (!form.name || !form.price || !form.category) { showToast("Please fill required fields", "error"); return; }
    const item = { ...form, price: Number(form.price), id: editItem ? editItem.id : Date.now(), img: form.img || `https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=80` };
    setMenu(prev => editItem ? prev.map(m => m.id === editItem.id ? item : m) : [...prev, item]);
    setShowModal(false);
    showToast(editItem ? "Dish updated!" : "Dish added to menu!");
  };

  const deleteItem = (id) => { setMenu(prev => prev.filter(m => m.id !== id)); setDelConfirm(null); showToast("Dish removed from menu"); };

  const updateEnquiryStatus = (id, status) => { setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e)); showToast("Status updated"); };

  const stats = { total: menu.length, veg: menu.filter(m => m.tag === "Veg").length, featured: menu.filter(m => m.featured).length, cats: new Set(menu.map(m => m.category)).size };

  const filteredMenu = catFilter === "All" ? menu : menu.filter(m => m.category === catFilter);
  const existingCats = ["All", ...new Set(menu.map(m => m.category))];

  const StatusBadge = ({ s }) => {
    const colors = { New: [G.blue, "#DBEAFE"], Pending: [G.gold, "#FEF3C7"], Confirmed: [G.green, G.greenS], Declined: [G.red, "#FEF2F2"] };
    const [c, bg] = colors[s] || [G.muted, G.cream];
    return <Badge color={c} bg={bg}>{s}</Badge>;
  };

  const tabs = [{ id: "overview", label: "📊 Overview" }, { id: "menu", label: "🍽️ Menu Items" }, { id: "enquiries", label: "📋 Enquiries" }];

  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: "#F8F7F4" }}>
      <Toast msg={toast?.msg} type={toast?.type} />

      {/* Admin Header */}
      <div style={{ background: G.deep, padding: "20px 5%", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid rgba(200,134,26,0.2)` }}>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: G.goldL, fontWeight: 600 }}>Admin Dashboard</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>Amma's Kitchen · Control Panel</div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E" }} /> Logged in as Admin
          </div>
          <Btn onClick={onLogout} variant="ghost" size="sm" style={{ color: "rgba(255,255,255,0.7)", borderColor: "rgba(255,255,255,0.2)" }}>Sign Out</Btn>
        </div>
      </div>

      {/* Tab Bar */}
      <div style={{ background: G.white, borderBottom: `1px solid ${G.border}`, padding: "0 5%", display: "flex", gap: 4 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "16px 20px", background: "none", border: "none", borderBottom: tab === t.id ? `3px solid ${G.rust}` : "3px solid transparent", color: tab === t.id ? G.rust : G.muted, fontFamily: "'DM Sans',sans-serif", fontWeight: 500, fontSize: 14, cursor: "pointer", transition: "all 0.2s" }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "32px 5%" }}>

        {/* ── OVERVIEW ── */}
        {tab === "overview" && (
          <div className="fadeUp">
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: G.deep, marginBottom: 28 }}>Overview</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 18, marginBottom: 36 }}>
              {[
                { label: "Total Dishes", val: stats.total, icon: "🍽️", bg: "#FEF3C7", c: "#92400E" },
                { label: "Veg Dishes", val: stats.veg, icon: "🌿", bg: G.greenS, c: G.green },
                { label: "Featured", val: stats.featured, icon: "⭐", bg: "#FFF7ED", c: G.rust },
                { label: "Categories", val: stats.cats, icon: "📂", bg: "#EFF6FF", c: G.blue },
                { label: "Enquiries", val: enquiries.length, icon: "📋", bg: "#F5F3FF", c: "#7C3AED" },
                { label: "New Leads", val: enquiries.filter(e => e.status === "New").length, icon: "🔔", bg: "#FEF2F2", c: G.red },
              ].map(({ label, val, icon, bg, c }) => (
                <div key={label} style={{ background: G.white, border: `1px solid ${G.border}`, borderRadius: 16, padding: "22px 20px" }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 34, color: G.deep, fontWeight: 700 }}>{val}</div>
                  <div style={{ fontSize: 13, color: G.muted, marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div style={{ background: G.white, border: `1px solid ${G.border}`, borderRadius: 16, padding: 24 }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: G.deep, marginBottom: 18 }}>Recent Enquiries</h3>
                {enquiries.slice(0, 3).map(e => (
                  <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${G.border}` }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 14 }}>{e.name}</div>
                      <div style={{ fontSize: 12, color: G.muted }}>{e.event} · {e.guests} guests · {e.date}</div>
                    </div>
                    <StatusBadge s={e.status} />
                  </div>
                ))}
                <button onClick={() => setTab("enquiries")} style={{ marginTop: 14, background: "none", border: "none", color: G.rust, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>View all enquiries →</button>
              </div>
              <div style={{ background: G.white, border: `1px solid ${G.border}`, borderRadius: 16, padding: 24 }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: G.deep, marginBottom: 18 }}>Menu by Category</h3>
                {[...new Set(menu.map(m => m.category))].map(cat => {
                  const count = menu.filter(m => m.category === cat).length;
                  const pct = Math.round((count / menu.length) * 100);
                  return (
                    <div key={cat} style={{ marginBottom: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                        <span style={{ fontWeight: 500 }}>{cat}</span>
                        <span style={{ color: G.muted }}>{count} dishes</span>
                      </div>
                      <div style={{ height: 6, background: G.cream, borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: G.rust, borderRadius: 3, transition: "width 0.5s" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── MENU MANAGEMENT ── */}
        {tab === "menu" && (
          <div className="fadeUp">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: G.deep }}>Menu Management</h2>
              <Btn onClick={openAdd} style={{ gap: 8 }}>+ Add New Dish</Btn>
            </div>

            {/* Category filter tabs */}
            <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" }}>
              {existingCats.map(c => (
                <button key={c} onClick={() => setCatFilter(c)} style={{ border: catFilter === c ? "none" : `1px solid ${G.border}`, background: catFilter === c ? G.rust : G.white, color: catFilter === c ? "#fff" : G.muted, padding: "7px 16px", borderRadius: 50, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>{c} {c !== "All" ? `(${menu.filter(m => m.category === c).length})` : `(${menu.length})`}</button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 20 }}>
              {filteredMenu.map(item => (
                <div key={item.id} style={{ background: G.white, border: `1px solid ${G.border}`, borderRadius: 16, overflow: "hidden" }}>
                  <div style={{ height: 160, backgroundImage: `url(${item.img})`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
                    <div style={{ position: "absolute", inset: 0, background: "rgba(26,10,0,0.35)" }} />
                    <div style={{ position: "absolute", top: 10, left: 10 }}><Badge color={item.tag === "Veg" ? G.green : "#9A3412"} bg={item.tag === "Veg" ? G.greenS : "#FEF3C7"}>{item.tag}</Badge></div>
                    {item.featured && <div style={{ position: "absolute", top: 10, right: 10 }}><Badge color={G.gold} bg="rgba(0,0,0,0.6)">⭐ Featured</Badge></div>}
                  </div>
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ fontSize: 11, color: G.gold, fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>{item.category}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 18, color: G.deep, marginBottom: 4 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: G.muted, marginBottom: 12, lineHeight: 1.5 }}>{item.desc}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: G.rust, fontWeight: 700 }}>₹{item.price}</div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => openEdit(item)} style={{ background: G.cream, border: `1px solid ${G.border}`, color: G.text, padding: "5px 12px", borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>Edit</button>
                        <button onClick={() => setDelConfirm(item.id)} style={{ background: "#FEF2F2", border: "1px solid #FECACA", color: G.red, padding: "5px 12px", borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>Delete</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── ENQUIRIES ── */}
        {tab === "enquiries" && (
          <div className="fadeUp">
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, color: G.deep, marginBottom: 24 }}>Enquiries & Bookings</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {enquiries.map(e => (
                <div key={e.id} style={{ background: G.white, border: `1px solid ${G.border}`, borderRadius: 16, padding: "22px 24px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: 20, alignItems: "start" }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{e.name}</div>
                      <div style={{ fontSize: 13, color: G.muted }}>{e.email}</div>
                      <div style={{ fontSize: 13, color: G.muted }}>{e.phone}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>📅 {e.date}</div>
                      <div style={{ fontSize: 13, color: G.muted }}>👥 {e.guests} guests</div>
                      <div style={{ fontSize: 13, color: G.muted }}>🎉 {e.event}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Package: <span style={{ color: G.rust }}>{e.package}</span></div>
                      {e.message && <div style={{ fontSize: 12, color: G.muted, lineHeight: 1.5, background: G.cream, padding: "8px 10px", borderRadius: 8 }}>{e.message}</div>}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
                      <StatusBadge s={e.status} />
                      <select value={e.status} onChange={ev => updateEnquiryStatus(e.id, ev.target.value)}
                        style={{ fontSize: 12, padding: "5px 10px", borderRadius: 8, border: `1px solid ${G.border}`, color: G.text, background: G.white, cursor: "pointer" }}>
                        {["New", "Pending", "Confirmed", "Declined"].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              ))}
              {enquiries.length === 0 && <div style={{ textAlign: "center", padding: "60px 0", color: G.muted }}>No enquiries yet.</div>}
            </div>
          </div>
        )}
      </div>

      {/* ADD / EDIT MODAL */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editItem ? "Edit Dish" : "Add New Dish"}>
        <Input label="Dish Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Chicken Biriyani" required />
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: G.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>Description</label>
          <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} placeholder="Short description of the dish…" style={{ width: "100%", padding: "10px 14px", border: `1.5px solid ${G.border}`, borderRadius: 10, fontSize: 14, color: G.text, resize: "vertical", minHeight: 80, fontFamily: "'DM Sans',sans-serif", outline: "none" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Input label="Price (₹)" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} type="number" placeholder="e.g. 200" required />
          <Select label="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} options={CATEGORIES} required />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Select label="Tag" value={form.tag} onChange={e => setForm({ ...form, tag: e.target.value })} options={TAGS} />
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: G.muted, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>Featured?</label>
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              {[true, false].map(v => (
                <button key={String(v)} onClick={() => setForm({ ...form, featured: v })} style={{ flex: 1, padding: "9px", borderRadius: 8, border: `1.5px solid ${form.featured === v ? G.gold : G.border}`, background: form.featured === v ? "#FEF3C7" : G.white, color: form.featured === v ? "#92400E" : G.muted, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                  {v ? "⭐ Yes" : "No"}
                </button>
              ))}
            </div>
          </div>
        </div>
        <Input label="Image URL (optional)" value={form.img} onChange={e => setForm({ ...form, img: e.target.value })} placeholder="https://..." />
        {form.img && <div style={{ height: 120, backgroundImage: `url(${form.img})`, backgroundSize: "cover", backgroundPosition: "center", borderRadius: 10, marginBottom: 16, border: `1px solid ${G.border}` }} />}
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <Btn onClick={() => setShowModal(false)} variant="ghost">Cancel</Btn>
          <Btn onClick={saveItem}>{editItem ? "Save Changes" : "Add Dish"}</Btn>
        </div>
      </Modal>

      {/* DELETE CONFIRM */}
      <Modal open={!!delConfirm} onClose={() => setDelConfirm(null)} title="Delete Dish?">
        <p style={{ fontSize: 15, color: G.muted, marginBottom: 24 }}>This action cannot be undone. The dish will be permanently removed from the menu.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <Btn onClick={() => setDelConfirm(null)} variant="ghost">Cancel</Btn>
          <Btn onClick={() => deleteItem(delConfirm)} variant="danger">Yes, Delete</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── MAIN APP ─────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("Home");
  const [menu, setMenu] = useState(INITIAL_MENU);
  const [enquiries, setEnquiries] = useState(INITIAL_ENQUIRIES);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  // Secret admin access: click logo 5 times
  const logoClicks = useRef(0);
  const handleLogoClick = () => { logoClicks.current++; if (logoClicks.current >= 5) { setIsAdmin(true); logoClicks.current = 0; } };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const handleAdminNav = (p) => {
    if (p === "Admin" && !adminLoggedIn) { setPage("AdminLogin"); } else { setPage(p); }
  };

  if (page === "AdminLogin") return <AdminLogin onLogin={() => { setAdminLoggedIn(true); setPage("Admin"); }} />;

  if (page === "Admin" && adminLoggedIn) return (
    <>
      <Nav page={page} setPage={handleAdminNav} isAdmin={isAdmin} />
      <AdminDashboard menu={menu} setMenu={setMenu} enquiries={enquiries} setEnquiries={setEnquiries} onLogout={() => { setAdminLoggedIn(false); setIsAdmin(false); setPage("Home"); }} />
    </>
  );

  return (
    <>
      <div onClick={handleLogoClick} style={{ position: "fixed", top: 0, left: 0, width: 120, height: 64, zIndex: 600, cursor: "default" }} />
      <Nav page={page} setPage={handleAdminNav} isAdmin={isAdmin} />
      {page === "Home" && <Home setPage={setPage} menu={menu} />}
      {page === "Menu" && <MenuPage menu={menu} />}
      {page === "Packages" && <Packages setPage={setPage} />}
      {page === "Contact" && <Contact />}
    </>
  );
}
