import React, { useEffect, useMemo, useState } from 'react'
import { Sprout, LayoutDashboard, Store, Handshake, Truck, Users, Bell, Search, Plus, ArrowUpRight, Wallet, Package, MapPin, Menu, X, CheckCircle2, Wheat, Calculator, Sparkles, ShieldCheck, MessageCircle, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8081'

const cropsDemo = [
  { id: 1, cropName: 'Premium Paddy', variety: 'BPT rice · Grade A', quantity: 120, price: 2380, location: 'Nidadavole, AP', category: 'Grains', emoji: '🌾' },
  { id: 2, cropName: 'Red Chilli', variety: 'Teja · Grade A', quantity: 35, price: 12800, location: 'Guntur, AP', category: 'Spices', emoji: '🌶️' },
  { id: 3, cropName: 'Fresh Tomatoes', variety: 'Hybrid · Grade A', quantity: 80, price: 1850, location: 'Tanuku, AP', category: 'Vegetables', emoji: '🍅' },
  { id: 4, cropName: 'Sweet Corn', variety: 'Fresh harvest', quantity: 55, price: 2100, location: 'Rajahmundry, AP', category: 'Vegetables', emoji: '🌽' }
]
const demoOffers = [
  { id: 101, cropName: 'Premium Paddy', buyerName: 'Sri Lakshmi Foods', quantity: 40, price: 2460, status: 'Pending' },
  { id: 102, cropName: 'Red Chilli', buyerName: 'Andhra Spice Traders', quantity: 10, price: 13200, status: 'Pending' }
]
const money = n => '₹' + Number(n || 0).toLocaleString('en-IN')

const words = {
  English: {
    Overview:'Overview', Marketplace:'Marketplace', 'My Crops':'My Crops', 'Offers & Bids':'Offers & Bids',
    Transport:'Transport', 'AI Advisor':'AI Advisor', 'Profit Calculator':'Profit Calculator',
    Community:'Community', Deliveries:'Deliveries', Reports:'Reports', workspace:'Workspace',
    menu:'MAIN MENU', logout:'Logout', language:'Language', addCrop:'Add crop',
    search:'Search crops...', all:'All', crops:'Crops listed', offers:'Pending offers',
    revenue:'Expected revenue', orders:'Pending orders', crop:'Crop', quantity:'Quantity',
    price:'Expected price', location:'Location', status:'Status', available:'Available',
    accept:'Accept', reject:'Reject', publish:'Publish listing', addListing:'Add a crop listing',
    calculator:'Calculate your crop profit', selling:'Selling price (₹ / quintal)',
    qty:'Quantity (quintals)', production:'Production cost (₹)', transportCost:'Transport cost (₹)',
    other:'Other expenses (₹)', net:'Estimated net profit', browse:'Browse marketplace',
    signIn:'Sign in', create:'Create account', fullName:'Full name', email:'Email address',
    password:'Password', accountType:'Account type', farmer:'Farmer', buyer:'Buyer',
    transporter:'Transporter', admin:'Admin', noCrops:'No crops found.',
    farmerDesc:'Manage your crops, receive buyer offers and estimate your earnings.',
    buyerDesc:'Discover produce, compare prices and connect with farmers.',
    transporterDesc:'Manage transport opportunities and delivery activities.',
    adminDesc:'Monitor marketplace activity and platform information.',
    welcome:'Welcome', interest:"I'm interested", sample:'Student demo · Prices shown are sample data'
  },
  తెలుగు: {
    Overview:'సారాంశం', Marketplace:'మార్కెట్', 'My Crops':'నా పంటలు',
    'Offers & Bids':'ఆఫర్లు & బిడ్లు', Transport:'రవాణా', 'AI Advisor':'AI సలహాదారు',
    'Profit Calculator':'లాభాల లెక్కింపు', Community:'రైతుల సంఘం', Deliveries:'డెలివరీలు',
    Reports:'నివేదికలు', workspace:'వర్క్‌స్పేస్', menu:'ప్రధాన మెనూ', logout:'లాగ్ అవుట్',
    language:'భాష', addCrop:'పంటను జోడించండి', search:'పంటలను వెతకండి...', all:'అన్నీ',
    crops:'జాబితాలోని పంటలు', offers:'పెండింగ్ ఆఫర్లు', revenue:'అంచనా ఆదాయం',
    orders:'పెండింగ్ ఆర్డర్లు', crop:'పంట', quantity:'పరిమాణం', price:'అంచనా ధర',
    location:'ప్రాంతం', status:'స్థితి', available:'అందుబాటులో ఉంది',
    accept:'అంగీకరించండి', reject:'తిరస్కరించండి', publish:'జాబితాలో చేర్చండి',
    addListing:'పంట వివరాలు జోడించండి', calculator:'పంట లాభాన్ని లెక్కించండి',
    selling:'అమ్మకపు ధర (₹ / క్వింటాల్)', qty:'పరిమాణం (క్వింటాళ్లు)',
    production:'ఉత్పత్తి ఖర్చు (₹)', transportCost:'రవాణా ఖర్చు (₹)',
    other:'ఇతర ఖర్చులు (₹)', net:'అంచనా నికర లాభం', browse:'మార్కెట్ చూడండి',
    signIn:'లాగిన్', create:'ఖాతా సృష్టించండి', fullName:'పూర్తి పేరు',
    email:'ఇమెయిల్', password:'పాస్‌వర్డ్', accountType:'ఖాతా రకం',
    farmer:'రైతు', buyer:'కొనుగోలుదారు', transporter:'రవాణాదారు', admin:'అడ్మిన్',
    noCrops:'పంటలు కనబడలేదు.', farmerDesc:'మీ పంటలను నిర్వహించండి, ఆఫర్లు పొందండి, లాభాలను లెక్కించండి.',
    buyerDesc:'పంటలను చూడండి, ధరలను పోల్చండి, రైతులను సంప్రదించండి.',
    transporterDesc:'రవాణా అవకాశాలు మరియు డెలివరీలను నిర్వహించండి.',
    adminDesc:'మార్కెట్ మరియు ప్లాట్‌ఫారమ్ కార్యకలాపాలను పర్యవేక్షించండి.',
    welcome:'స్వాగతం', interest:'ఆసక్తి ఉంది', sample:'విద్యార్థి డెమో · చూపిన ధరలు నమూనా ధరలు'
  },
  हिन्दी: {
    Overview:'अवलोकन', Marketplace:'बाज़ार', 'My Crops':'मेरी फसलें',
    'Offers & Bids':'ऑफ़र और बोलियाँ', Transport:'परिवहन', 'AI Advisor':'AI सलाहकार',
    'Profit Calculator':'लाभ कैलकुलेटर', Community:'समुदाय', Deliveries:'डिलीवरी',
    Reports:'रिपोर्ट', workspace:'कार्यस्थान', menu:'मुख्य मेनू', logout:'लॉग आउट',
    language:'भाषा', addCrop:'फसल जोड़ें', search:'फसलें खोजें...', all:'सभी',
    crops:'सूचीबद्ध फसलें', offers:'लंबित ऑफ़र', revenue:'अनुमानित आय',
    orders:'लंबित ऑर्डर', crop:'फसल', quantity:'मात्रा', price:'अपेक्षित मूल्य',
    location:'स्थान', status:'स्थिति', available:'उपलब्ध', accept:'स्वीकार करें',
    reject:'अस्वीकार करें', publish:'सूची प्रकाशित करें', addListing:'फसल सूची जोड़ें',
    calculator:'फसल का लाभ निकालें', selling:'बिक्री मूल्य (₹ / क्विंटल)',
    qty:'मात्रा (क्विंटल)', production:'उत्पादन लागत (₹)', transportCost:'परिवहन लागत (₹)',
    other:'अन्य खर्च (₹)', net:'अनुमानित शुद्ध लाभ', browse:'बाज़ार देखें',
    signIn:'साइन इन', create:'खाता बनाएँ', fullName:'पूरा नाम', email:'ईमेल पता',
    password:'पासवर्ड', accountType:'खाते का प्रकार', farmer:'किसान',
    buyer:'खरीदार', transporter:'परिवहनकर्ता', admin:'एडमिन', noCrops:'कोई फसल नहीं मिली।',
    farmerDesc:'अपनी फसलें संभालें, खरीदारों के ऑफ़र पाएँ और लाभ निकालें।',
    buyerDesc:'फसलें खोजें, कीमतों की तुलना करें और किसानों से जुड़ें।',
    transporterDesc:'परिवहन और डिलीवरी गतिविधियाँ संभालें।',
    adminDesc:'बाज़ार और प्लेटफ़ॉर्म गतिविधियों की निगरानी करें।',
    welcome:'स्वागत है', interest:'रुचि है', sample:'छात्र डेमो · दिखाई गई कीमतें नमूना हैं'
  }
}

const roleMenus = {
  Farmer: [['Overview',LayoutDashboard],['Marketplace',Store],['My Crops',Wheat],['Offers & Bids',Handshake],['Transport',Truck],['AI Advisor',Sparkles],['Profit Calculator',Calculator],['Community',Users]],
  Buyer: [['Overview',LayoutDashboard],['Marketplace',Store],['Offers & Bids',Handshake],['Transport',Truck],['Community',Users]],
  Transporter: [['Overview',LayoutDashboard],['Transport',Truck],['Deliveries',Package],['Marketplace',Store]],
  Admin: [['Overview',LayoutDashboard],['Marketplace',Store],['Reports',BarChart3],['Community',Users]]
}

function App() {
  const [session,setSession] = useState(() => {