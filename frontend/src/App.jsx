import React, { useEffect, useMemo, useState } from "react";
import {
  Sprout, LayoutDashboard, Store, Handshake, Truck, Users, Bell, Search,
  Plus, Wallet, Package, MapPin, Menu, X, Wheat, Calculator, Sparkles,
  ShieldCheck, MessageCircle, BarChart3, LogOut, CheckCircle2, Trash2
} from "lucide-react";
import { motion } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:8081";

const DEMO_CROPS = [
  { id: 1, cropName: "Premium Paddy", variety: "BPT rice · Grade A", quantity: 120, price: 2380, location: "Nidadavole, AP", category: "Grains", emoji: "🌾", farmer: "Ravi Kumar" },
  { id: 2, cropName: "Red Chilli", variety: "Teja · Grade A", quantity: 35, price: 12800, location: "Guntur, AP", category: "Spices", emoji: "🌶️", farmer: "Lakshmi" },
  { id: 3, cropName: "Fresh Tomatoes", variety: "Hybrid · Grade A", quantity: 80, price: 1850, location: "Tanuku, AP", category: "Vegetables", emoji: "🍅", farmer: "Suresh" },
  { id: 4, cropName: "Sweet Corn", variety: "Fresh harvest", quantity: 55, price: 2100, location: "Rajahmundry, AP", category: "Vegetables", emoji: "🌽", farmer: "Anitha" }
];

const INITIAL_OFFERS = [
  { id: 101, cropName: "Premium Paddy", buyerName: "Sri Lakshmi Foods", quantity: 40, price: 2460, status: "Pending" },
  { id: 102, cropName: "Red Chilli", buyerName: "Andhra Spice Traders", quantity: 10, price: 13200, status: "Pending" }
];

const T = {
  English: {
    Overview:"Overview", Marketplace:"Marketplace", "My Crops":"My Crops", "Offers & Bids":"Offers & Bids",
    Transport:"Transport", "AI Advisor":"AI Advisor", "Profit Calculator":"Profit Calculator",
    Community:"Community", Deliveries:"Deliveries", Reports:"Reports", menu:"MAIN MENU",
    logout:"Logout", language:"Language", addCrop:"Add crop", search:"Search crops...",
    all:"All", crops:"Crops listed", offers:"Pending offers", revenue:"Expected revenue",
    orders:"Pending orders", crop:"Crop", quantity:"Quantity", price:"Price / quintal",
    location:"Location", status:"Status", available:"Available", accept:"Accept",
    reject:"Reject", publish:"Publish listing", addListing:"Add a crop listing",
    calculator:"Calculate your crop profit", selling:"Selling price (₹ / quintal)",
    qty:"Quantity (quintals)", production:"Production cost (₹)", transportCost:"Transport cost (₹)",
    other:"Other expenses (₹)", net:"Estimated net profit", browse:"Browse marketplace",
    signIn:"Sign in", create:"Create account", fullName:"Full name", email:"Email address",
    password:"Password", accountType:"Account type", farmer:"Farmer", buyer:"Buyer",
    transporter:"Transporter", admin:"Admin", noCrops:"No crops found.",
    farmerDesc:"Manage your crops, receive buyer offers and estimate your earnings.",
    buyerDesc:"Discover produce, compare prices and connect with farmers.",
    transporterDesc:"Manage transport opportunities and delivery activities.",
    adminDesc:"Monitor marketplace activity and platform information.",
    welcome:"Welcome", sample:"Student demo · Prices shown are sample data",
    deliveries:"Available delivery requests", reports:"Marketplace reports",
    advisor:"Ask about crop prices, farming practices or market trends.",
    send:"Send", save:"Save", name:"Crop name", variety:"Variety / grade",
    category:"Category", choose:"Choose category", grains:"Grains", vegetables:"Vegetables",
    spices:"Spices", fruits:"Fruits", cancel:"Cancel", posted:"Listing added successfully."
  },
  తెలుగు: {
    Overview:"సారాంశం", Marketplace:"మార్కెట్", "My Crops":"నా పంటలు", "Offers & Bids":"ఆఫర్లు & బిడ్లు",
    Transport:"రవాణా", "AI Advisor":"AI సలహాదారు", "Profit Calculator":"లాభాల లెక్కింపు",
    Community:"రైతుల సంఘం", Deliveries:"డెలివరీలు", Reports:"నివేదికలు", menu:"ప్రధాన మెనూ",
    logout:"లాగ్ అవుట్", language:"భాష", addCrop:"పంటను జోడించండి", search:"పంటలను వెతకండి...",
    all:"అన్నీ", crops:"జాబితాలోని పంటలు", offers:"పెండింగ్ ఆఫర్లు", revenue:"అంచనా ఆదాయం",
    orders:"పెండింగ్ ఆర్డర్లు", crop:"పంట", quantity:"పరిమాణం", price:"క్వింటాల్ ధర",
    location:"ప్రాంతం", status:"స్థితి", available:"అందుబాటులో ఉంది", accept:"అంగీకరించండి",
    reject:"తిరస్కరించండి", publish:"జాబితాలో చేర్చండి", addListing:"పంట వివరాలు జోడించండి",
    calculator:"పంట లాభాన్ని లెక్కించండి", selling:"అమ్మకపు ధర (₹ / క్వింటాల్)",
    qty:"పరిమాణం (క్వింటాళ్లు)", production:"ఉత్పత్తి ఖర్చు (₹)", transportCost:"రవాణా ఖర్చు (₹)",
    other:"ఇతర ఖర్చులు (₹)", net:"అంచనా నికర లాభం", browse:"మార్కెట్ చూడండి",
    signIn:"లాగిన్", create:"ఖాతా సృష్టించండి", fullName:"పూర్తి పేరు", email:"ఇమెయిల్",
    password:"పాస్‌వర్డ్", accountType:"ఖాతా రకం", farmer:"రైతు", buyer:"కొనుగోలుదారు",
    transporter:"రవాణాదారు", admin:"అడ్మిన్", noCrops:"పంటలు కనబడలేదు.",
    farmerDesc:"మీ పంటలను నిర్వహించండి, ఆఫర్లు పొందండి, లాభాలను లెక్కించండి.",
    buyerDesc:"పంటలను చూడండి, ధరలను పోల్చండి, రైతులను సంప్రదించండి.",
    transporterDesc:"రవాణా అవకాశాలు మరియు డెలివరీలను నిర్వహించండి.",
    adminDesc:"మార్కెట్ మరియు ప్లాట్‌ఫారమ్ కార్యకలాపాలను పర్యవేక్షించండి.",
    welcome:"స్వాగతం", sample:"విద్యార్థి డెమో · చూపిన ధరలు నమూనా ధరలు",
    deliveries:"డెలివరీ అభ్యర్థనలు", reports:"మార్కెట్ నివేదికలు",
    advisor:"పంట ధరలు, వ్యవసాయ పద్ధతులు లేదా మార్కెట్ గురించి అడగండి.",
    send:"పంపండి", save:"సేవ్", name:"పంట పేరు", variety:"రకం / గ్రేడ్",
    category:"వర్గం", choose:"వర్గాన్ని ఎంచుకోండి", grains:"ధాన్యాలు", vegetables:"కూరగాయలు",
    spices:"సుగంధ ద్రవ్యాలు", fruits:"పండ్లు", cancel:"రద్దు", posted:"పంట జాబితా విజయవంతంగా జోడించబడింది."
  },
  हिन्दी: {
    Overview:"अवलोकन", Marketplace:"बाज़ार", "My Crops":"मेरी फसलें", "Offers & Bids":"ऑफ़र और बोलियाँ",
    Transport:"परिवहन", "AI Advisor":"AI सलाहकार", "Profit Calculator":"लाभ कैलकुलेटर",
    Community:"समुदाय", Deliveries:"डिलीवरी", Reports:"रिपोर्ट", menu:"मुख्य मेनू",
    logout:"लॉग आउट", language:"भाषा", addCrop:"फसल जोड़ें", search:"फसलें खोजें...",
    all:"सभी", crops:"सूचीबद्ध फसलें", offers:"लंबित ऑफ़र", revenue:"अनुमानित आय",
    orders:"लंबित ऑर्डर", crop:"फसल", quantity:"मात्रा", price:"प्रति क्विंटल मूल्य",
    location:"स्थान", status:"स्थिति", available:"उपलब्ध", accept:"स्वीकार करें",
    reject:"अस्वीकार करें", publish:"सूची प्रकाशित करें", addListing:"फसल सूची जोड़ें",
    calculator:"फसल का लाभ निकालें", selling:"बिक्री मूल्य (₹ / क्विंटल)",
    qty:"मात्रा (क्विंटल)", production:"उत्पादन लागत (₹)", transportCost:"परिवहन लागत (₹)",
    other:"अन्य खर्च (₹)", net:"अनुमानित शुद्ध लाभ", browse:"बाज़ार देखें",
    signIn:"साइन इन", create:"खाता बनाएँ", fullName:"पूरा नाम", email:"ईमेल पता",
    password:"पासवर्ड", accountType:"खाते का प्रकार", farmer:"किसान", buyer:"खरीदार",
    transporter:"परिवहनकर्ता", admin:"एडमिन", noCrops:"कोई फसल नहीं मिली।",
    farmerDesc:"अपनी फसलें संभालें, खरीदारों के ऑफ़र पाएँ और लाभ निकालें।",
    buyerDesc:"फसलें खोजें, कीमतों की तुलना करें और किसानों से जुड़ें।",
    transporterDesc:"परिवहन और डिलीवरी गतिविधियाँ संभालें।",
    adminDesc:"बाज़ार और प्लेटफ़ॉर्म गतिविधियों की निगरानी करें।",
    welcome:"स्वागत है", sample:"छात्र डेमो · दिखाई गई कीमतें नमूना हैं",
    deliveries:"उपलब्ध डिलीवरी अनुरोध", reports:"बाज़ार रिपोर्ट",
    advisor:"फसल की कीमतों, खेती या बाज़ार के बारे में पूछें।",
    send:"भेजें", save:"सहेजें", name:"फसल का नाम", variety:"किस्म / ग्रेड",
    category:"श्रेणी", choose:"श्रेणी चुनें", grains:"अनाज", vegetables:"सब्ज़ियाँ",
    spices:"मसाले", fruits:"फल", cancel:"रद्द करें", posted:"फसल सूची सफलतापूर्वक जोड़ी गई।"
  }
};

const MENUS = {
  Farmer: [["Overview", LayoutDashboard], ["Marketplace", Store], ["My Crops", Wheat], ["Offers & Bids", Handshake], ["Transport", Truck], ["AI Advisor", Sparkles], ["Profit Calculator", Calculator], ["Community", Users]],
  Buyer: [["Overview", LayoutDashboard], ["Marketplace", Store], ["Offers & Bids", Handshake], ["Transport", Truck], ["Community", Users]],
  Transporter: [["Overview", LayoutDashboard], ["Transport", Truck], ["Deliveries", Package], ["Marketplace", Store]],
  Admin: [["Overview", LayoutDashboard], ["Marketplace", Store], ["Reports", BarChart3], ["Community", Users]]
};

const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");
const roleLabel = (role, t) => t[role.toLowerCase()] || role;

function App() {
  const [session, setSession] = useState(() => {
    try { return JSON.parse(localStorage.getItem("krishi_session") || "null"); }
    catch { return null; }
  });
  const [language, setLanguage] = useState(() => localStorage.getItem("krishi_language") || "English");
  const [page, setPage] = useState("Overview");
  const [crops, setCrops] = useState(DEMO_CROPS);
  const [offers, setOffers] = useState(INITIAL_OFFERS);
  const [query, setQuery] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chat, setChat] = useState([]);
  const [authMode, setAuthMode] = useState("login");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const t = T[language] || T.English;
  const role = session?.role || "Farmer";

  useEffect(() => { localStorage.setItem("krishi_language", language); }, [language]);
  useEffect(() => { if (session) localStorage.setItem("krishi_session", JSON.stringify(session)); else localStorage.removeItem("krishi_session"); }, [session]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredCrops = useMemo(() => crops.filter(c =>
    `${c.cropName} ${c.variety} ${c.location} ${c.category}`.toLowerCase().includes(query.toLowerCase())
  ), [crops, query]);

  async function handleAuth(event) {
    event.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      password: form.get("password"),
      role: form.get("role")
    };
    try {
      const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
      const response = await fetch(`${API}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `Request failed (${response.status})`);
      }
      const data = await response.json();
      setSession({
        name: data.name || data.user?.name || payload.name || payload.email.split("@")[0],
        email: data.email || data.user?.email || payload.email,
        role: (data.role || data.user?.role || payload.role || "Farmer").replace(/^ROLE_/, "")
      });
      setPage("Overview");
    } catch (error) {
      setAuthError(`Could not ${authMode === "login" ? "sign in" : "create account"} with the backend. ${error.message}. Check that the backend is running. For a UI demo, use Demo login below.`);
    } finally { setAuthLoading(false); }
  }

  function demoLogin(roleChoice) {
    setSession({ name: `Demo ${roleChoice}`, email: `${roleChoice.toLowerCase()}@demo.local`, role: roleChoice });
    setPage("Overview");
    setAuthError("");
  }

  function logout() { setSession(null); setPage("Overview"); }

  function addCrop(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const item = {
      id: Date.now(), cropName: data.get("cropName"), variety: data.get("variety"),
      quantity: Number(data.get("quantity")), price: Number(data.get("price")),
      location: data.get("location"), category: data.get("category"),
      emoji: data.get("category") === "Spices" ? "🌶️" : data.get("category") === "Vegetables" ? "🍅" : data.get("category") === "Fruits" ? "🍎" : "🌾",
      farmer: session?.name || "You"
    };
    setCrops(old => [item, ...old]);
    setShowAdd(false);
    setToast(t.posted);
  }

  function updateOffer(id, status) {
    setOffers(old => old.map(o => o.id === id ? { ...o, status } : o));
    setToast(`Offer ${status.toLowerCase()}.`);
  }

  function sendChat(event) {
    event.preventDefault();
    if (!chatInput.trim()) return;
    const question = chatInput.trim();
    setChat(old => [...old, { from: "user", text: question }]);
    setChatInput("");
    setTimeout(() => setChat(old => [...old, { from: "bot", text: "For a reliable decision, compare today's local mandi price, crop quality, transport cost and nearby buyer offers. This demo advisor does not fetch live market prices." }]), 350);
  }

  if (!session) return <AuthScreen t={t} language={language} setLanguage={setLanguage} authMode={authMode} setAuthMode={setAuthMode} handleAuth={handleAuth} loading={authLoading} error={authError} demoLogin={demoLogin} />;

  const nav = MENUS[role] || MENUS.Farmer;
  const pendingOffers = offers.filter(o => o.status === "Pending").length;
  const revenue = crops.reduce((sum, c) => sum + c.quantity * c.price, 0);

  return (
    <div className="app-shell">
      <style>{styles}</style>
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-icon"><Sprout size={23}/></div><div><b>KrishiConnect</b><small>Farm to Market</small></div><button className="icon-btn close-mobile" onClick={() => setMobileMenu(false)}><X/></button></div>
        <div className="side-label">{t.menu}</div>
        <nav>{nav.map(([label, Icon]) => <button key={label} className={`nav-item ${page === label ? "active" : ""}`} onClick={() => {setPage(label);setMobileMenu(false);}}><Icon size={18}/><span>{t[label] || label}</span></button>)}</nav>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><MessageCircle size={18}/></div><b>Need help?</b><p>Explore the tools available in your workspace.</p><button onClick={() => setPage(role === "Farmer" ? "AI Advisor" : "Community")}>Explore tools <span>→</span></button></div><button className="nav-item logout" onClick={logout}><LogOut size={18}/>{t.logout}</button></div>
      </aside>
      {mobileMenu && <div className="scrim" onClick={() => setMobileMenu(false)}/>}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn menu-toggle" onClick={() => setMobileMenu(true)}><Menu/></button>
          <div className="crumb">Workspace <span>/</span> <b>{t[page] || page}</b></div>
          <div className="top-actions"><select aria-label="Language" value={language} onChange={e => setLanguage(e.target.value)}><option>English</option><option>తెలుగు</option><option>हिन्दी</option></select><button className="icon-btn notification" title="Notifications"><Bell size={19}/><i/></button><div className="user-chip"><div className="avatar">{session.name?.charAt(0)?.toUpperCase() || "U"}</div><div><b>{session.name}</b><small>{role}</small></div></div></div>
        </header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow">{role} WORKSPACE</div><h1>{t.welcome}, {session.name?.split(" ")[0]} 👋</h1><p>{t[`${role.toLowerCase()}Desc`] || t.farmerDesc}</p></div>{role === "Farmer" && <button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={18}/>{t.addCrop}</button>}</div>
          {page === "Overview" && <Overview role={role} t={t} crops={crops} offers={offers} revenue={revenue} setPage={setPage}/>}
          {page === "Marketplace" && <Marketplace t={t} crops={filteredCrops} query={query} setQuery={setQuery} role={role} setToast={setToast}/>}
          {page === "My Crops" && <MyCrops t={t} crops={crops.filter(c => c.farmer === session.name || c.farmer === "You")} onAdd={() => setShowAdd(true)}/>}
          {page === "Offers & Bids" && <Offers t={t} offers={offers} role={role} updateOffer={updateOffer}/>}
          {page === "Transport" && <Transport t={t} role={role}/>}
          {page === "Deliveries" && <Deliveries t={t}/>}
          {page === "AI Advisor" && <Advisor t={t} chat={chat} chatInput={chatInput} setChatInput={setChatInput} sendChat={sendChat}/>}
          {page === "Profit Calculator" && <ProfitCalculator t={t}/>}
          {page === "Community" && <Community/>}
          {page === "Reports" && <Reports t={t} crops={crops} offers={offers}/>}
          <p className="sample-note">{t.sample}</p>
        </div>
      </main>
      {showAdd && <div className="modal-backdrop" onMouseDown={e => {if(e.target === e.currentTarget) setShowAdd(false);}}><form className="modal" onSubmit={addCrop}><div className="modal-head"><div><div className="eyebrow">FARMER TO MARKET</div><h2>{t.addListing}</h2></div><button type="button" className="icon-btn" onClick={() => setShowAdd(false)}><X/></button></div><label>{t.name}<input name="cropName" required placeholder="e.g. Paddy"/></label><label>{t.variety}<input name="variety" required placeholder="e.g. BPT Grade A"/></label><div className="form-grid"><label>{t.quantity}<input name="quantity" type="number" min="1" required/></label><label>{t.price}<input name="price" type="number" min="1" required/></label></div><label>{t.location}<input name="location" required placeholder="Village, District"/></label><label>{t.category}<select name="category"><option value="Grains">{t.grains}</option><option value="Vegetables">{t.vegetables}</option><option value="Spices">{t.spices}</option><option value="Fruits">{t.fruits}</option></select></label><div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setShowAdd(false)}>{t.cancel}</button><button className="primary-btn"><Plus size={17}/>{t.publish}</button></div></form></div>}
      {toast && <div className="toast"><CheckCircle2 size={18}/>{toast}</div>}
    </div>
  );
}

function AuthScreen({ t, language, setLanguage, authMode, setAuthMode, handleAuth, loading, error, demoLogin }) {
  return <div className="auth-page"><style>{styles}</style><div className="auth-art"><div className="auth-brand"><div className="brand-icon"><Sprout size={24}/></div><b>KrishiConnect</b></div><div className="art-copy"><span>GROW TOGETHER</span><h1>Connecting farmers<br/>to better markets.</h1><p>A smarter marketplace for farmers, buyers and transport partners.</p></div><div className="art-bottom">🌾 &nbsp; Better connections. Better harvests.</div></div><div className="auth-panel"><div className="auth-top"><span>Welcome to KrishiConnect</span><select value={language} onChange={e => setLanguage(e.target.value)}><option>English</option><option>తెలుగు</option><option>हिन्दी</option></select></div><form className="auth-form" onSubmit={handleAuth}><div className="eyebrow">YOUR AGRICULTURE WORKSPACE</div><h2>{authMode === "login" ? t.signIn : t.create}</h2><p>Enter your details to continue.</p>{authMode === "register" && <label>{t.fullName}<input name="name" required placeholder="Your name"/></label>}<label>{t.email}<input name="email" type="email" required placeholder="you@example.com"/></label><label>{t.password}<input name="password" type="password" required minLength="4" placeholder="Enter password"/></label><label>{t.accountType}<select name="role" defaultValue="Farmer"><option value="Farmer">{t.farmer}</option><option value="Buyer">{t.buyer}</option><option value="Transporter">{t.transporter}</option><option value="Admin">{t.admin}</option></select></label>{error && <div className="error-msg">{error}</div>}<button className="primary-btn auth-submit" disabled={loading}>{loading ? "Please wait..." : authMode === "login" ? t.signIn : t.create}</button><div className="switch-auth">{authMode === "login" ? "New to KrishiConnect?" : "Already have an account?"} <button type="button" onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}>{authMode === "login" ? t.create : t.signIn}</button></div><div className="demo-box"><b>Try the interface without backend</b><p>Demo mode uses sample data and does not create a real account.</p><div className="demo-buttons">{["Farmer","Buyer","Transporter","Admin"].map(r => <button type="button" key={r} onClick={() => demoLogin(r)}>{r}</button>)}</div></div></form></div></div>;
}

function StatCard({ icon: Icon, label, value, note }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={19}/></div></div><strong>{value}</strong><small>{note}</small></div>;
}
function Overview({ role, t, crops, offers, revenue, setPage }) {
  const stats = role === "Farmer" ? [[Wheat,t.crops,crops.length,"Across the marketplace"],[Handshake,t.offers,offers.filter(o=>o.status==="Pending").length,"Awaiting response"],[Wallet,t.revenue,money(revenue),"Based on listed quantity"]] :
    role === "Buyer" ? [[Store,"Available listings",crops.length,"Browse fresh produce"],[Handshake,t.orders,offers.length,"Sample marketplace offers"],[CheckCircle2,"Categories",4,"Explore different crops"]] :
    role === "Transporter" ? [[Truck,"Delivery requests",3,"Sample opportunities"],[Package,"Active deliveries",1,"Demo activity"],[Wallet,"Potential earnings",money(8500),"Illustrative estimate"]] :
    [[Store,"Total listings",crops.length,"Marketplace activity"],[Users,"User roles",4,"Farmer, buyer, transporter, admin"],[BarChart3,"Pending offers",offers.filter(o=>o.status==="Pending").length,"Needs attention"]];
  return <><div className="stats-grid">{stats.map(([I,l,v,n])=><StatCard key={l} icon={I} label={l} value={v} note={n}/>)}</div><div className="section-grid"><section className="panel"><div className="panel-heading"><div><h3>{role==="Farmer"?"Recent crop listings":role==="Buyer"?"Latest produce":role==="Transporter"?"Transport opportunities":"Marketplace activity"}</h3><p>Explore current sample marketplace data</p></div><button className="text-btn" onClick={()=>setPage("Marketplace")}>View all →</button></div><div className="mini-list">{crops.slice(0,4).map(c=><div className="mini-row" key={c.id}><div className="crop-emoji">{c.emoji}</div><div className="grow"><b>{c.cropName}</b><small>{c.location}</small></div><strong>{money(c.price)}</strong></div>)}</div></section><section className="panel quick-panel"><h3>Quick actions</h3><p>Jump to a workspace feature</p>{(role==="Farmer"?["My Crops","Offers & Bids","Profit Calculator"]:role==="Buyer"?["Marketplace","Offers & Bids","Community"]:role==="Transporter"?["Transport","Deliveries","Marketplace"]:["Marketplace","Reports","Community"]).map((x,i)=><button className="quick-link" key={x} onClick={()=>setPage(x)}><span>{[<Store/>,<Handshake/>,<Calculator/>][i]}</span>{t[x]||x}<b>→</b></button>)}</section></div></>;
}
function Marketplace({ t, crops, query, setQuery, role, setToast }) {
  return <section className="panel"><div className="market-toolbar"><div><h3>Fresh from farms</h3><p>Discover produce and compare asking prices.</p></div><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></div></div><div className="crop-grid">{crops.map(c=><article className="crop-card" key={c.id}><div className="crop-art">{c.emoji}<span>{c.category}</span></div><div className="crop-info"><h3>{c.cropName}</h3><p>{c.variety}</p><div className="crop-meta"><span><MapPin size={14}/>{c.location}</span><span><Package size={14}/>{c.quantity} quintals</span></div><div className="crop-price"><strong>{money(c.price)}</strong><small>/ quintal</small></div>{role==="Buyer" && <button className="primary-btn full-btn" onClick={()=>setToast("Interest recorded in this demo.")}>I'm interested</button>}</div></article>)}</div>{crops.length===0&&<div className="empty">{t.noCrops}</div>}</section>;
}
function MyCrops({ t, crops, onAdd }) { return <section className="panel"><div className="panel-heading"><div><h3>{t["My Crops"]}</h3><p>Listings created in this session</p></div><button className="primary-btn" onClick={onAdd}><Plus size={17}/>{t.addCrop}</button></div>{crops.length ? <div className="table-wrap"><table><thead><tr><th>{t.crop}</th><th>{t.quantity}</th><th>{t.price}</th><th>{t.location}</th></tr></thead><tbody>{crops.map(c=><tr key={c.id}><td><b>{c.emoji} {c.cropName}</b><small>{c.variety}</small></td><td>{c.quantity} qtl</td><td>{money(c.price)}</td><td>{c.location}</td></tr>)}</tbody></table></div>:<div className="empty">No personal listings yet. Add your first crop.</div>}</section>; }
function Offers({ t, offers, role, updateOffer }) { return <section className="panel"><div className="panel-heading"><div><h3>{t["Offers & Bids"]}</h3><p>Review sample buyer offers and their status.</p></div></div>{offers.map(o=><div className="offer-row" key={o.id}><div className="offer-symbol"><Handshake/></div><div className="grow"><b>{o.cropName}</b><small>{o.buyerName} · {o.quantity} quintals</small></div><div className="offer-price"><b>{money(o.price)}</b><small>per quintal</small></div><span className={`status ${o.status.toLowerCase()}`}>{o.status}</span>{role==="Farmer"&&o.status==="Pending"&&<div className="offer-actions"><button onClick={()=>updateOffer(o.id,"Accepted")}>{t.accept}</button><button onClick={()=>updateOffer(o.id,"Rejected")}>{t.reject}</button></div>}</div>)}</section>; }
function Transport({ t, role }) { return <section className="panel"><div className="panel-heading"><div><h3>{t.Transport}</h3><p>Connect produce with transport services.</p></div></div><div className="stats-grid"><StatCard icon={Truck} label="Available vehicles" value="12" note="Sample data"/><StatCard icon={MapPin} label="Routes" value="8" note="Nearby districts"/><StatCard icon={Package} label="Loads available" value="3" note="Demo requests"/></div><div className="info-banner"><Truck/><div><b>{role==="Transporter"?"Transport partner workspace":"Transport coordination"}</b><p>{role==="Transporter"?"You can review sample delivery opportunities here.":"Farmers and buyers can coordinate pickup and delivery with transport partners."}</p></div></div></section>; }
function Deliveries({ t }) { return <section className="panel"><h3>{t.deliveries}</h3><p>Sample delivery requests for transport partners.</p>{["Paddy · Nidadavole to Rajahmundry","Tomatoes · Tanuku to Kakinada","Chilli · Guntur to Vijayawada"].map((x,i)=><div className="mini-row" key={x}><div className="stat-icon"><Truck/></div><div className="grow"><b>{x}</b><small>{i+1} · Pickup schedule to be confirmed</small></div><span className="status pending">Open</span></div>)}</section>; }
function Advisor({ t, chat, chatInput, setChatInput, sendChat }) { return <section className="panel advisor"><div className="advisor-head"><div className="advisor-logo"><Sparkles/></div><div><h3>{t["AI Advisor"]}</h3><p>{t.advisor}</p></div></div><div className="chat-window">{chat.length===0&&<div className="bot-message">Namaste! I can help you think through crop planning, costs and market decisions. What would you like to know?</div>}{chat.map((m,i)=><div className={m.from==="user"?"user-message":"bot-message"} key={i}>{m.text}</div>)}</div><form className="chat-form" onSubmit={sendChat}><input value={chatInput} onChange={e=>setChatInput(e.target.value)} placeholder="Type your question..."/><button className="primary-btn">{t.send}</button></form></section>; }
function ProfitCalculator({ t }) { const [price,setPrice]=useState(2380),[qty,setQty]=useState(10),[production,setProduction]=useState(12000),[transport,setTransport]=useState(1500),[other,setOther]=useState(500); const profit=price*qty-production-transport-other; return <section className="panel calculator-panel"><div><h3>{t.calculator}</h3><p>Enter your estimated values to calculate profit.</p></div><div className="calculator-grid"><div className="calc-fields">{[[t.selling,price,setPrice],[t.qty,qty,setQty],[t.production,production,setProduction],[t.transportCost,transport,setTransport],[t.other,other,setOther]].map(([label,value,set])=><label key={label}>{label}<input type="number" min="0" value={value} onChange={e=>set(Number(e.target.value))}/></label>)}</div><div className="profit-result"><div className="result-icon"><Wallet/></div><span>{t.net}</span><strong className={profit<0?"negative":""}>{money(profit)}</strong><small>{profit>=0?"Estimated profit after expenses":"Estimated loss based on entered values"}</small><div className="result-equation">{money(price*qty)} sales − {money(production+transport+other)} expenses</div></div></div></section>; }
function Community() { return <section className="panel"><h3>Farmer community</h3><p>Share knowledge and learn from other participants.</p>{[{icon:"🌱",title:"Crop planning discussion",desc:"Share sowing schedules and seasonal tips."},{icon:"💧",title:"Water-saving practices",desc:"Discuss irrigation and water management."},{icon:"🤝",title:"Local farmer connections",desc:"Connect with growers and market participants."}].map(x=><div className="community-row" key={x.title}><span>{x.icon}</span><div><b>{x.title}</b><p>{x.desc}</p></div><MessageCircle/></div>)}</section>; }
function Reports({ t, crops, offers }) { return <section className="panel"><h3>{t.reports}</h3><p>Summary of the sample data currently displayed in this app.</p><div className="stats-grid"><StatCard icon={Wheat} label="Listed crop types" value={crops.length} note="Current listings"/><StatCard icon={Handshake} label="Total offers" value={offers.length} note="All statuses"/><StatCard icon={ShieldCheck} label="Accepted offers" value={offers.filter(o=>o.status==="Accepted").length} note="In this session"/></div><div className="table-wrap"><table><thead><tr><th>Crop</th><th>Quantity</th><th>Price</th><th>Farmer</th></tr></thead><tbody>{crops.map(c=><tr key={c.id}><td>{c.cropName}</td><td>{c.quantity} qtl</td><td>{money(c.price)}</td><td>{c.farmer}</td></tr>)}</tbody></table></div></section>; }

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#20352b;background:#f5f8f5;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0}.app-shell{min-height:100vh;background:#f5f8f5}.sidebar{position:fixed;inset:0 auto 0 0;width:250px;background:#fff;border-right:1px solid #e8eee9;padding:25px 17px;display:flex;flex-direction:column;z-index:10}.brand{display:flex;align-items:center;gap:11px;padding:0 8px 32px}.brand-icon{width:42px;height:42px;border-radius:13px;background:#e9f5e9;color:#24834b;display:grid;place-items:center}.brand b{font:800 17px Manrope}.brand small{display:block;color:#8b9a90;font-size:11px;margin-top:2px}.side-label,.eyebrow{font-size:10px;letter-spacing:1.3px;font-weight:800;color:#94a399}.side-label{padding:0 12px 12px}.sidebar nav{display:grid;gap:5px}.nav-item{border:0;background:transparent;color:#65766b;display:flex;align-items:center;gap:13px;padding:12px 13px;border-radius:10px;text-align:left;font:600 13px 'DM Sans';cursor:pointer}.nav-item:hover,.nav-item.active{background:#edf6ee;color:#21824a}.sidebar-bottom{margin-top:auto}.help-card{background:#f3f8f3;border:1px solid #e8f0e8;border-radius:13px;padding:15px;margin-bottom:17px}.help-icon{color:#27834b;margin-bottom:9px}.help-card b{font-size:13px}.help-card p{font-size:11px;line-height:1.6;color:#7b8c80}.help-card button,.text-btn{border:0;background:none;color:#27834b;font-weight:700;font-size:11px;cursor:pointer;padding:0}.logout{width:100%;border-top:1px solid #edf0ed;border-radius:0;padding-top:18px}.main-area{margin-left:250px;min-height:100vh}.topbar{height:76px;background:#fff;border-bottom:1px solid #e9efea;display:flex;align-items:center;justify-content:space-between;padding:0 36px;position:sticky;top:0;z-index:5}.crumb{font-size:12px;color:#95a197}.crumb span{padding:0 9px;color:#c5cec7}.crumb b{color:#35483d}.top-actions{display:flex;align-items:center;gap:19px}.top-actions select,.auth-top select{border:1px solid #e5ece6;border-radius:8px;padding:9px 11px;background:#fff;color:#405247;font:600 12px 'DM Sans'}.icon-btn{position:relative;border:0;background:transparent;color:#627368;cursor:pointer;padding:7px;display:grid;place-items:center}.notification i{position:absolute;width:6px;height:6px;background:#e78b48;border-radius:50%;top:6px;right:6px}.user-chip{display:flex;align-items:center;gap:9px}.avatar{width:35px;height:35px;border-radius:50%;background:#e8f3e9;color:#27834b;display:grid;place-items:center;font-weight:800}.user-chip b{display:block;font-size:11px}.user-chip small{font-size:10px;color:#8a988e}.content{max-width:1450px;margin:auto;padding:34px 38px}.welcome-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:27px}.welcome-row h1{font:800 26px Manrope;margin:8px 0 6px;letter-spacing:-.7px}.welcome-row p,.panel-heading p,.panel>p,.market-toolbar p,.calculator-panel>div>p{margin:0;color:#8a988e;font-size:12px}.primary-btn{border:0;border-radius:9px;background:#23834a;color:#fff;padding:11px 16px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font:700 12px 'DM Sans';cursor:pointer;box-shadow:0 4px 10px #23834a1c}.primary-btn:hover{background:#196c3b}.primary-btn:disabled{opacity:.6;cursor:wait}.secondary-btn{border:1px solid #e1e9e2;background:#fff;color:#526257;padding:11px 16px;border-radius:9px;font-weight:700;cursor:pointer}.stats-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin-bottom:20px}.stat-card,.panel{background:#fff;border:1px solid #e8eee9;border-radius:14px}.stat-card{padding:18px 19px}.stat-top{display:flex;justify-content:space-between;align-items:center;color:#829087;font-size:11px;font-weight:600}.stat-icon{width:36px;height:36px;border-radius:10px;background:#edf6ee;color:#28834b;display:grid;place-items:center}.stat-card strong{display:block;font:800 24px Manrope;margin:12px 0 3px}.stat-card>small{font-size:10px;color:#9aa69d}.section-grid{display:grid;grid-template-columns:1.4fr 1fr;gap:16px}.panel{padding:22px;margin-bottom:18px}.panel h3{font:800 15px Manrope;margin:0 0 6px}.panel-heading,.market-toolbar{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:18px}.mini-list{margin-top:12px}.mini-row{display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid #f0f3f0}.mini-row:last-child{border-bottom:0}.crop-emoji{width:40px;height:40px;border-radius:11px;background:#f5f8ef;display:grid;place-items:center;font-size:22px}.grow{flex:1;min-width:0}.grow b,.mini-row b{font-size:12px}.grow small,.mini-row small{display:block;color:#929e95;font-size:10px;margin-top:4px}.mini-row>strong{font-size:12px}.quick-panel>p{font-size:11px;color:#95a197;margin:0 0 12px}.quick-link{width:100%;display:flex;align-items:center;gap:11px;padding:13px 0;border:0;border-bottom:1px solid #f0f3f0;background:none;text-align:left;color:#53655a;font:600 12px 'DM Sans';cursor:pointer}.quick-link span{color:#28834b}.quick-link b{margin-left:auto;color:#9ba79e}.sample-note{text-align:center;color:#a0aaa3;font-size:10px;margin:28px 0 8px}.market-toolbar{flex-wrap:wrap}.search-box{display:flex;align-items:center;gap:8px;border:1px solid #e5ece6;border-radius:9px;padding:0 11px;color:#8a998e}.search-box input{border:0;outline:0;padding:10px 0;font:12px 'DM Sans';width:180px}.crop-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}.crop-card{border:1px solid #edf1ed;border-radius:12px;overflow:hidden}.crop-art{height:105px;background:linear-gradient(135deg,#edf6e9,#f7f7ed);display:grid;place-items:center;font-size:43px;position:relative}.crop-art span{position:absolute;top:10px;right:10px;background:#ffffffd9;padding:5px 8px;border-radius:20px;color:#647469;font-size:9px}.crop-info{padding:14px}.crop-info h3{margin:0 0 4px;font-size:13px}.crop-info>p{font-size:10px;color:#98a39a;margin:0 0 13px}.crop-meta{display:grid;gap:7px;color:#7e8d82;font-size:10px}.crop-meta span{display:flex;align-items:center;gap:5px}.crop-price{border-top:1px solid #eff2ef;margin-top:13px;padding-top:12px}.crop-price strong{font:800 17px Manrope}.crop-price small{color:#97a39a;font-size:10px;margin-left:4px}.full-btn{width:100%;margin-top:12px;padding:9px}.empty{text-align:center;color:#96a198;padding:35px;font-size:12px}.table-wrap{overflow:auto}table{width:100%;border-collapse:collapse;text-align:left;font-size:12px}th{font-size:10px;color:#8d9a90;background:#f8faf8;font-weight:700}td,th{padding:13px;border-bottom:1px solid #edf1ed}td small{display:block;color:#96a198;margin-top:4px}.offer-row{display:flex;align-items:center;gap:13px;padding:15px 0;border-bottom:1px solid #edf1ed}.offer-symbol{width:38px;height:38px;border-radius:10px;background:#eff6ef;color:#29834b;display:grid;place-items:center}.offer-price{text-align:right}.offer-price b{font-size:12px;display:block}.offer-price small{font-size:9px;color:#99a39c}.status{font-size:9px;padding:6px 9px;border-radius:20px;background:#fff5e8;color:#b77931;font-weight:700}.status.accepted{background:#eaf6ec;color:#27834b}.status.rejected{background:#fceeee;color:#b55d5d}.offer-actions{display:flex;gap:6px}.offer-actions button{border:1px solid #dfe9e0;background:#fff;border-radius:7px;padding:7px 9px;color:#27834b;font-size:10px;font-weight:700;cursor:pointer}.offer-actions button+button{color:#a75f5f}.info-banner{display:flex;align-items:center;gap:15px;background:#f2f8f2;border-radius:12px;padding:18px;color:#27834b}.info-banner p{font-size:11px;color:#829087;margin:5px 0 0}.advisor-head{display:flex;gap:13px;align-items:center}.advisor-logo{width:43px;height:43px;border-radius:13px;background:#eff5ff;color:#647fbd;display:grid;place-items:center}.advisor-head p{font-size:11px;color:#909c92;margin:0}.chat-window{min-height:220px;max-height:360px;overflow:auto;background:#f8faf8;border-radius:12px;padding:17px;margin:20px 0;display:flex;flex-direction:column;gap:10px}.bot-message,.user-message{max-width:80%;padding:11px 13px;border-radius:11px;font-size:11px;line-height:1.6}.bot-message{background:#fff;border:1px solid #edf1ed;align-self:flex-start}.user-message{background:#eaf5eb;color:#275d39;align-self:flex-end}.chat-form{display:flex;gap:9px}.chat-form input,.calc-fields input,.modal input,.modal select,.auth-form input,.auth-form select{width:100%;border:1px solid #e3eae4;border-radius:8px;padding:11px 12px;outline:none;font:12px 'DM Sans';color:#405247;background:#fff}.chat-form input:focus,.calc-fields input:focus,.modal input:focus,.auth-form input:focus{border-color:#6ca77d}.calculator-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:22px;margin-top:22px}.calc-fields{display:grid;grid-template-columns:1fr 1fr;gap:13px}.calc-fields label,.modal label,.auth-form label{display:grid;gap:7px;color:#718076;font-size:10px;font-weight:700}.calc-fields label:first-child{grid-column:span 2}.profit-result{background:#eff7ef;border-radius:13px;padding:23px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}.result-icon{width:40px;height:40px;border-radius:11px;background:#dceedd;color:#27834b;display:grid;place-items:center;margin-bottom:14px}.profit-result>span{font-size:11px;color:#75877a}.profit-result>strong{font:800 29px Manrope;color:#24834b;margin:8px 0}.profit-result>strong.negative{color:#b65d5d}.profit-result>small,.result-equation{font-size:10px;color:#839187}.result-equation{border-top:1px solid #dce9dc;padding-top:12px;margin-top:17px;width:100%}.community-row{display:flex;align-items:center;gap:14px;padding:17px 0;border-bottom:1px solid #edf1ed}.community-row>span{font-size:26px}.community-row div{flex:1}.community-row b{font-size:12px}.community-row p{margin:4px 0 0;color:#929e95;font-size:10px}.community-row>svg{color:#8c9a90}.modal-backdrop{position:fixed;inset:0;background:#14251c80;z-index:30;display:grid;place-items:center;padding:18px}.modal{width:min(500px,100%);background:#fff;border-radius:16px;padding:24px;display:grid;gap:14px;box-shadow:0 20px 70px #10221835}.modal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}.modal h2{font:800 20px Manrope;margin:6px 0 0}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.modal-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:6px}.toast{position:fixed;bottom:25px;right:25px;background:#203d2c;color:#fff;padding:13px 17px;border-radius:10px;display:flex;align-items:center;gap:9px;font-size:12px;z-index:40;box-shadow:0 8px 30px #1c382633}.auth-page{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;background:#fff}.auth-art{background:linear-gradient(145deg,#123e2b,#23633b 60%,#6d9a52);color:#fff;padding:35px 8%;display:flex;flex-direction:column;position:relative;overflow:hidden}.auth-art:after{content:'🌾';position:absolute;font-size:240px;right:-20px;bottom:40px;opacity:.12;transform:rotate(-18deg)}.auth-brand{display:flex;align-items:center;gap:12px;font:800 18px Manrope}.auth-brand .brand-icon{background:#ffffff20;color:#fff}.art-copy{margin:auto 0;position:relative;z-index:1}.art-copy span{font-size:10px;letter-spacing:2px;color:#c5e1c2;font-weight:800}.art-copy h1{font:800 clamp(32px,4vw,52px) Manrope;line-height:1.15;margin:18px 0}.art-copy p{max-width:390px;color:#d5e4d6;font-size:14px;line-height:1.8}.art-bottom{font-size:11px;color:#d1e1d2;position:relative;z-index:1}.auth-panel{padding:30px 9%;display:flex;flex-direction:column}.auth-top{display:flex;justify-content:space-between;align-items:center;color:#839087;font-size:11px}.auth-form{width:min(390px,100%);margin:auto;display:grid;gap:15px}.auth-form h2{font:800 29px Manrope;margin:0}.auth-form>p{margin:-9px 0 4px;color:#8d9a90;font-size:12px}.auth-submit{width:100%;margin-top:4px;padding:13px}.switch-auth{text-align:center;font-size:11px;color:#87948a}.switch-auth button{border:0;background:none;color:#23834a;font-weight:800;cursor:pointer}.error-msg{padding:10px;background:#fff0ef;color:#a84d47;border-radius:8px;font-size:10px;line-height:1.5}.demo-box{border:1px dashed #dce7dd;background:#f9fbf9;padding:13px;border-radius:10px}.demo-box b{font-size:11px}.demo-box p{font-size:10px;color:#89968d;margin:5px 0 10px}.demo-buttons{display:flex;gap:6px;flex-wrap:wrap}.demo-buttons button{border:1px solid #dce8dd;background:#fff;color:#39724b;border-radius:7px;padding:7px 10px;font-size:10px;font-weight:700;cursor:pointer}.menu-toggle,.close-mobile,.scrim{display:none}
@media(max-width:1050px){.sidebar{width:220px}.main-area{margin-left:220px}.content{padding:28px 24px}.crop-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.topbar{padding:0 24px}}
@media(max-width:760px){.sidebar{transform:translateX(-100%);transition:transform .25s;width:260px}.sidebar.sidebar-open{transform:translateX(0)}.scrim{display:block;position:fixed;inset:0;background:#10251b66;z-index:9}.main-area{margin-left:0}.topbar{height:65px;padding:0 15px}.menu-toggle{display:grid}.crumb{margin-right:auto;margin-left:8px}.top-actions{gap:9px}.user-chip>div:last-child{display:none}.content{padding:25px 15px}.welcome-row{align-items:flex-start;gap:12px}.welcome-row h1{font-size:21px}.welcome-row .primary-btn{font-size:10px;padding:10px}.stats-grid{grid-template-columns:1fr 1fr}.section-grid,.calculator-grid{grid-template-columns:1fr}.crop-grid{grid-template-columns:1fr 1fr}.auth-page{grid-template-columns:1fr}.auth-art{display:none}.auth-panel{min-height:100vh;padding:25px}.auth-form{margin:auto}.close-mobile{display:grid;margin-left:auto}.brand{padding-bottom:25px}.offer-row{flex-wrap:wrap}.offer-actions{margin-left:auto}.calculator-grid{gap:14px}}
@media(max-width:430px){.crop-grid{grid-template-columns:1fr}.stats-grid{gap:9px}.stat-card{padding:13px}.stat-card strong{font-size:20px}.top-actions select{max-width:94px;padding:8px 5px}.notification{display:none}.welcome-row{flex-direction:column}.form-grid,.calc-fields{grid-template-columns:1fr}.calc-fields label:first-child{grid-column:auto}.panel{padding:16px}.offer-price{margin-left:auto}}
`;

export default App;
