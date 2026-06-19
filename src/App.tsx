import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, MapPin, Handshake, Home, ArrowRight, Instagram, Mail, BookOpen, Quote, Leaf, Flame, Sandwich, Disc, Salad as SaladIcon, Coffee, Search, Star, Filter, Phone } from 'lucide-react';
import PrezzoPreloader from './PrezzoPreloader';

// ───────────────────────────────────────────────────────────────────────────────

type Page = 'home' | 'menu' | 'locations' | 'franchise' | 'story' | 'offers' | 'faq' | 'terms' | 'delivery' | 'care' | 'privacy';

const CATEGORIES = [
  { id: "ALL", name: "All Items", icon: Menu },
  { id: "VEG PIZZA", name: "Veg Pizza", icon: Leaf },
  { id: "NON-VEG PIZZA", name: "Non-Veg Pizza", icon: Flame },
  { id: "CALZONE", name: "Calzone", icon: Sandwich },
  { id: "SIDE ORDERS", name: "Sides", icon: Disc },
  { id: "SALADS", name: "Salads", icon: SaladIcon },
  { id: "BEVERAGES", name: "Drinks", icon: Coffee },
];

const MENU_DATA: { [key: string]: any[] } = {
  "VEG PIZZA": [
    { id: "v1", name: "Exotic Veg", description: "Corn, Capsicum, Tomato, Oregano", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: true, price: 99, isBestseller: true, img: "/assets/product/Exotic Veg pizza.jpeg" },
    { id: "v2", name: "X-Cheese Margherita", description: "Extra Cheese", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: true, price: 99, img: "/assets/product/Veg Bonanza pizza.png" },
    { id: "v3", name: "Paneer Tikka", description: "Tikka Paneer, Coriander, Green Chilly", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: true, price: 99, isBestseller: true, img: "/assets/product/Hyderabadi Veg pizza.jpeg" },
    { id: "v4", name: "Hot N Sweet Veg", description: "Carrot, Bell Peppers, Capsicum, Baby Corn, Sweet Chilly Sauce", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: true, price: 99, img: "/assets/product/Hot n Sweet veg pizza.jpeg" },
    { id: "v5", name: "Paneer Chilly", description: "Paneer, Capsicum, Onion, Chilly, Chinese Sauce", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: true, price: 99, img: "/assets/product/Favorite Five veg pizza.jpeg" },
    { id: "v6", name: "Schezwan Special", description: "Baby Corn, Capsicum, Onion, Spring Onion, Schezwan", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: true, price: 99, img: "/assets/product/Veg Bonanza pizza.png" },
    { id: "v7", name: "Black Pepper Veg", description: "Vegetables in Black Pepper Sauce", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: true, price: 99, img: "/assets/product/Hyderabadi Veg pizza.jpeg" },
    { id: "v8", name: "Satay Veg", description: "Mushroom, Capsicum, Onion, Baby Corn, Satay Sauce", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: true, price: 99, img: "/assets/product/BBQ Chicken.png" },
  ],
  "NON-VEG PIZZA": [
    { id: "nv1", name: "Hot Garlic Chicken", description: "Chicken, Capsicum, Onion, Hot Garlic Sauce", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: false, price: 99, isBestseller: true, img: "/assets/product/Garlic Chicken pizza.jpeg" },
    { id: "nv2", name: "Roasted Chicken", description: "Roasted Chicken, Onions, Green Peppers", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: false, price: 99, img: "/assets/product/Chicken Fiesta pizza.jpeg" },
    { id: "nv3", name: "Chicken Tikka", description: "Chicken Tikka, Coriander, Green Chilly", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: false, price: 99, isBestseller: true, img: "/assets/product/Chicken Tikka pizza.jpeg" },
    { id: "nv4", name: "Butter Chicken", description: "Butter Chicken Sauce, Roasted Chicken", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: false, price: 99, img: "/assets/product/Butter Chicken pizza.jpeg" },
    { id: "nv5", name: "Hot N Sweet Chicken", description: "Chicken, Sweet Chilly Sauce, Bell Peppers", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: false, price: 99, img: "/assets/product/Chicken Mexicana.jpeg" },
    { id: "nv6", name: "Chilly Chicken", description: "Chinese Style Chilly Chicken", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: false, price: 99, img: "/assets/product/Chilli Chicken.jpeg" },
    { id: "nv7", name: "Black Pepper Chicken", description: "Chicken in Black Pepper Sauce", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: false, price: 99, img: "/assets/product/Hyderabadi Veg pizza.jpeg" },
    { id: "nv8", name: "BBQ Chicken", description: "Smoky BBQ Chicken, Onions", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: false, price: 99, img: "/assets/product/BBQ Chicken.png" },
    { id: "nv9", name: "Satay Chicken", description: "Chicken in Satay Sauce", sizes: { "Regular (7\")": 99, "Medium (10\")": 249 }, isVeg: false, price: 99, img: "/assets/product/Veg Bonanza pizza.png" },
  ],
  "CALZONE": [
    { id: "c1", name: "Cheese Veggie", description: "Veg", isVeg: true, price: 99, img: "/assets/product/Jumbo.jpeg" },
    { id: "c2", name: "Vegetarian Delight", description: "Veg", isVeg: true, price: 99, img: "/assets/product/Jumbo.jpeg" },
    { id: "c3", name: "Paneer Tikka Calzone", description: "Veg", isVeg: true, price: 99, isBestseller: true, img: "/assets/product/Jumbo.jpeg" },
    { id: "c4", name: "Honey Pepper Chicken", description: "Non-Veg", isVeg: false, price: 99, img: "/assets/product/Jumbo.jpeg" },
    { id: "c5", name: "Chicken & Cheese", description: "Non-Veg", isVeg: false, price: 99, isBestseller: true, img: "/assets/product/Jumbo.jpeg" },
    { id: "c6", name: "Spicy Chicken Calzone", description: "Non-Veg", isVeg: false, price: 99, img: "/assets/product/Jumbo.jpeg" },
  ],
  "SIDE ORDERS": [
    { id: "s1", name: "Traditional Garlic Bread", isVeg: true, price: 99, img: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=800" },
    { id: "s2", name: "Garlic Bread with Cheese", isVeg: true, price: 99, isBestseller: true, img: "https://images.unsplash.com/photo-1603033093047-d42b3b446546?w=800" },
    { id: "s3", name: "Chilly Cheese Toast", isVeg: true, price: 99, img: "https://images.unsplash.com/photo-1581005087387-92e106967735?w=800" },
    { id: "s4", name: "Butter Garlic Sticks", isVeg: true, price: 99, img: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=800" },
  ],
  "SALADS": [
    { id: "sl1", name: "Veg Salad with Liquid Cheese", isVeg: true, price: 99, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800" },
    { id: "sl2", name: "Non-Veg Salad", description: "Roast Chicken + Pineapple", isVeg: false, price: 99, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800" },
  ],
  "CHEESE BURST": [
    { id: "cb1", name: "Cheese Burst Upgrade (Regular)", isVeg: true, price: 99, img: "/assets/product/BBQ Chicken.png" },
    { id: "cb2", name: "Cheese Burst Upgrade (Medium)", isVeg: true, price: 199, img: "/assets/product/Chees Burst Hot n Sweet Chicken.jpeg" },
  ],
  "DIPS": [
    { id: "d1", name: "Cheese Dip", isVeg: true, price: 25, img: "https://images.unsplash.com/photo-1563599175592-c58dc214deff?w=800" },
    { id: "d2", name: "Cheese Jalapeno Dip", isVeg: true, price: 25, img: "https://images.unsplash.com/photo-1563599175592-c58dc214deff?w=800" },
  ],
  "BEVERAGES": [
    { id: "b1", name: "Coke (250ml)", isVeg: true, price: 20, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800" },
    { id: "b2", name: "Coke (600ml)", isVeg: true, price: 40, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800" },
    { id: "b3", name: "Thums Up (250ml)", isVeg: true, price: 20, img: "https://images.unsplash.com/photo-1629115916386-b4fad30f781c?w=800" },
    { id: "b4", name: "Thums Up (600ml)", isVeg: true, price: 40, img: "https://images.unsplash.com/photo-1629115916386-b4fad30f781c?w=800" },
  ],
  "EXTRA TOPPINGS": [
    { id: "et1", name: "Veg Toppings", description: "Onion, Tomato, Capsicum, Spinach, Corn, Mushroom, Pineapple, Jalapeno, etc.", isVeg: true, price: 30, img: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?w=800" },
    { id: "et2", name: "Non-Veg Toppings", description: "Chicken, Chicken Sausage, Chicken Salami", isVeg: false, price: 50, img: "/assets/product/Veg Bonanza pizza.png" },
  ]
};

const BOUTIQUES = [
  { name: 'ANTOP HILL (WADALA EAST)', desc: 'Shop No. 100, S.M. Dargah Road, Wadala (East), Mumbai 400037', phone: '7738083422, 9326164277', code: 'MUM-02', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Prezzo+Pizza+Antop+Hill+Wadala+Mumbai' },
  { name: 'CARNAC BUNDER', desc: 'Shop No. 8, Sugar Market Building, P D\'Mello Road, Mumbai 400009', phone: '7977529663, 8779153118', code: 'MUM-04', img: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Prezzo+Pizza+Carnac+Bunder+Mumbai' },
  { name: 'MALAD (EAST)', desc: 'Shop No. 4, Bhoomi Residency, Vaishet Pada No. 2, Triveni Nagar, Near Aastha Hospital, Malad (E), Mumbai 400097', phone: '7039791122, 7039791333', code: 'MUM-05', img: 'https://images.unsplash.com/photo-1554679665-f5537f187268?w=800', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Prezzo+Pizza+Malad+East+Mumbai' },
  { name: 'DADAR (EAST)', desc: 'Shop No. 3, Vazir Chawl, G.D. Ambekar Marg, Naigaon, Dadar East, Mumbai 400014', phone: '7400409225, 7400469225', code: 'MUM-06', img: 'https://images.unsplash.com/photo-1580959375944-c7c70c111491?w=800', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Prezzo+Pizza+Dadar+East+Mumbai' },
  { name: 'NERUL (EAST)', desc: 'Shop No. 3, Plot No. 3B, Sector 15, Nerul (E), Navi Mumbai 400706', phone: '7678075222, 8692968431', code: 'NM-01', img: 'https://images.unsplash.com/photo-1564759298141-cef86f51d4d4?w=800', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Prezzo+Pizza+Nerul+Navi+Mumbai' },
  { name: 'PAREL VILLAGE', desc: 'Shop No. 2, Sahyadri S.R.A. Gruhnirman Sanstha Ltd., Marwadi Wadi, Mukund Anna Jadhav Marg, Parel, Mumbai 400012', phone: '9326977877, 7304677877', code: 'MUM-07', img: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Prezzo+Pizza+Parel+Village+Mumbai' },
  { name: 'MUMBRA STATION', desc: 'Shop No. 08, Sai Kiran Building, Below Eye Tech Eye Hospital, Near Alishan Theatre, Mumbra, Thane 400612', phone: '8976141858 (Station), 9372229872 (Bypass)', code: 'THN-01', img: 'https://images.unsplash.com/photo-1466978913421-bac2e5e714bc?w=800', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Prezzo+Pizza+Mumbra+Thane' },
];

const SOCIAL_VIDEOS = [
  {
    url: "https://cdn.pixabay.com/video/2020/05/25/40141-424933333_large.mp4",
    poster: "/assets/product/Chicken Fiesta pizza.jpeg",
    user: "@prezzo_official",
    likes: "12.4K"
  },
  {
    url: "https://cdn.pixabay.com/video/2022/08/24/129035-743153676_large.mp4",
    poster: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800",
    user: "@mumbai_eats",
    likes: "8.2K"
  },
  {
    url: "https://cdn.pixabay.com/video/2020/05/25/40142-424933334_large.mp4",
    poster: "/assets/product/Chees Burst Hot n Sweet Chicken.jpeg",
    user: "@pizza_lover",
    likes: "15.1K"
  },
  {
    url: "https://cdn.pixabay.com/video/2021/07/27/82823-581335417_large.mp4",
    poster: "https://images.unsplash.com/photo-1571066811402-9d8d77596f4e?w=800",
    user: "@foodie_mumbai",
    likes: "21.0K"
  },
  {
    url: "https://cdn.pixabay.com/video/2025/02/10/257321_large.mp4",
    poster: "/assets/product/Veg Bonanza pizza.png",
    user: "@prezzo_official",
    likes: "9.5K"
  }
];

const OFFERS = [
  "FREE GARLIC BREAD ON ORDERS ABOVE ₹599",
  "FLAT 15% OFF ON YOUR FIRST ORDER",
  "BUY 1 GET 1 ON SELECTED PIZZAS EVERY WEDNESDAY",
  "UNLIMITED FEAST STARTING AT ₹499",
  "COLLECT 5 STAMPS FOR A FREE MARGHERITA",
];

const DynamicOfferCard = ({ offers, className, onClick }: {
  offers: { title: string; subtitle: string; img: string; badge: string }[];
  className?: string;
  onClick?: () => void;
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % offers.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [offers.length]);

  const current = offers[index];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={`${className} relative overflow-hidden group cursor-pointer shadow-2xl rounded-[2.5rem] min-h-[250px]`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={current.img} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-gradient-to-t from-prezzo-ink via-prezzo-ink/40 to-transparent z-0"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full p-8 md:p-10 flex flex-col justify-between">
        <div>
          <AnimatePresence mode="wait">
            <motion.span
              key={current.badge}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-prezzo-yellow text-prezzo-red px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md inline-block mb-4"
            >
              {current.badge}
            </motion.span>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.h3
              key={current.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-3xl md:text-4xl font-black italic uppercase text-white tracking-tighter leading-none"
            >
              {current.title}
            </motion.h3>
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={current.subtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-white/80 font-black uppercase text-[10px] md:text-xs tracking-widest mt-4"
          >
            {current.subtitle}
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};







const LegalPage = ({ title, subtitle, content, onBack }: { title: string; subtitle: string; content: { q: string; a: string }[] | string; onBack: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="bg-prezzo-red min-h-screen relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(251,191,36,0.1)_0%,_transparent_60%)]"></div>
      <div className="max-w-4xl mx-auto px-4 pt-32 pb-40 relative z-10">
        <button onClick={onBack} className="flex items-center gap-4 text-prezzo-yellow font-black uppercase tracking-[0.3em] text-[10px] mb-16 hover:gap-6 transition-all group">
          <div className="w-10 h-10 rounded-full border border-prezzo-yellow/30 flex items-center justify-center group-hover:bg-prezzo-yellow group-hover:text-prezzo-red transition-all">
            <ArrowRight className="rotate-180 w-4 h-4" />
          </div>
          RETURN TO HQ
        </button>

        <div className="mb-24">
          <span className="text-prezzo-yellow/40 font-black uppercase tracking-[0.8em] text-[10px] block mb-4">PROTOCOL // {subtitle}</span>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase text-white tracking-tighter leading-none drop-shadow-2xl">{title}</h1>
        </div>

        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-16 shadow-2xl">
          {Array.isArray(content) ? (
            <div className="space-y-12">
              {content.map((item, i) => (
                <div key={i} className="group">
                  <h3 className="text-prezzo-yellow text-xl md:text-2xl font-black italic uppercase tracking-tighter mb-4 group-hover:translate-x-2 transition-transform">{item.q}</h3>
                  <p className="text-white/60 font-bold text-sm md:text-base leading-relaxed tracking-wide">{item.a}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="prose prose-invert max-w-none">
              <p className="text-white/70 font-bold text-lg leading-relaxed whitespace-pre-line">{content}</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const OFFERS_DATA = [
  { id: 'o1', title: 'BUY 1 GET 1 PIZZA', desc: 'Every Wednesday. Buy any medium pizza and get one of the same size free.', badge: 'WEEKLY', img: '/assets/product/Veg Bonanza pizza.png', accent: 'bg-prezzo-yellow' },
  { id: 'o2', title: 'JOIN THE EMPIRE', desc: 'Zero Franchise Fee for limited territories. Partner with India\'s fastest growing scale.', badge: 'EXPANSION', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800', accent: 'bg-prezzo-ink' },
  { id: 'o3', title: 'FREE GARLIC BREAD', desc: 'Complimentary traditional garlic bread on all orders above ₹599.', badge: 'DAILY', img: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=800', accent: 'bg-green-500' },
  { id: 'o4', title: 'LOGISTICS PROTOCOL', desc: 'Zero delivery charges within a 3KM radius of any Prezzo Boutique.', badge: 'LOCAL', img: '/assets/product/Veg Bonanza pizza.png', accent: 'bg-blue-500' },
  { id: 'o5', title: 'FIRST STRIKE', desc: 'Use code FIRST15 to get a flat 15% off on your first order.', badge: 'NEW_USERS', img: '/assets/product/Hyderabadi Veg pizza.jpeg', accent: 'bg-prezzo-yellow' },
  { id: 'o6', title: 'UNLIMITED FEAST', desc: 'All you can eat pizza and unlimited coke starting at just ₹499.', badge: 'ULTIMATE', img: '/assets/product/Chees Burst Hot n Sweet Chicken.jpeg', accent: 'bg-prezzo-ink' },
  { id: 'o7', title: 'CASHBACK REWARDS', desc: 'Earn 10% Prezzo credits on every order via our loyalty program.', badge: 'ROYALTY', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800', accent: 'bg-prezzo-yellow' },
  { id: 'o8', title: 'PARTY ARMORY', desc: 'Bulk orders for more than 10 people get an automatic 30% discount.', badge: 'BULK', img: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=800', accent: 'bg-prezzo-ink' },
];

function OffersPage({ onBack, onRedeem }: { onBack: () => void, onRedeem: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-prezzo-red min-h-screen text-white pb-32"
    >
      {/* Header */}
      <div className="relative py-32 md:py-56 px-4 md:px-10 overflow-hidden text-center border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08)_0%,_transparent_80%)] pointer-events-none"></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-prezzo-red to-transparent"></div>

        {/* Dynamic Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[45vw] font-black italic uppercase text-white/5 whitespace-nowrap leading-none">
            SAVINGS
          </div>
          <div className="absolute top-10 right-10 flex flex-col items-end gap-2 text-prezzo-yellow/20 font-mono text-[10px] tracking-widest uppercase">
            <span>NETWORK: PREZZO_SECURE</span>
            <span>TOKEN: {Math.random().toString(16).substring(2, 10).toUpperCase()}</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.button
            onClick={onBack}
            className="group mb-12 flex items-center gap-4 text-prezzo-yellow/40 hover:text-prezzo-yellow transition-colors mx-auto uppercase font-black text-[10px] tracking-[0.5em]"
          >
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-prezzo-yellow shadow-inner">
              <ArrowRight className="w-5 h-5 rotate-180" />
            </div>
            BACK TO BASE
          </motion.button>

          <h2 className="text-7xl md:text-[12rem] font-black italic uppercase tracking-tighter leading-none mb-4 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            INTEL <br /> <span className="text-prezzo-yellow">OFFERS</span>
          </h2>
          <p className="text-prezzo-yellow/40 font-black uppercase tracking-[0.8em] text-[10px] md:text-sm bg-white/5 inline-block px-10 py-3 rounded-full mt-8 border border-prezzo-yellow/10 backdrop-blur-md">
            Operational Protocols // Max Value
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-10 py-20 md:py-40">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          {OFFERS_DATA.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-white/5 border border-white/5 rounded-[4rem] overflow-hidden flex flex-col md:flex-row shadow-2xl hover:bg-white/[0.08] transition-all hover:scale-[1.01]"
            >
              <div className="w-full md:w-1/2 aspect-square md:aspect-auto relative overflow-hidden">
                <img src={offer.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
                <div className="absolute top-8 left-8">
                  <span className={`${offer.accent} px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest text-white shadow-xl ring-2 ring-white/10`}>
                    {offer.badge}
                  </span>
                </div>
              </div>
              <div className="p-10 md:p-14 md:w-1/2 flex flex-col justify-center">
                <h3 className="text-3xl md:text-5xl font-black italic uppercase leading-none tracking-tighter text-white mb-6 group-hover:text-prezzo-yellow transition-colors">
                  {offer.title}
                </h3>
                <p className="text-white/40 font-bold text-sm tracking-wide leading-relaxed mb-10">
                  {offer.desc}
                </p>
                <div className="relative group/btn">
                  <div className="absolute -inset-2 bg-prezzo-yellow/20 blur-xl opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                  <button
                    onClick={onRedeem}
                    className="relative bg-prezzo-yellow text-prezzo-red font-black px-10 py-5 rounded-2xl text-[10px] uppercase tracking-[0.3em] self-start hover:scale-105 transition-all shadow-xl active:scale-95"
                  >
                    REDEEM PROTOCOL
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activePage]);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'story', label: 'Our Story', icon: BookOpen },
    { id: 'offers', label: 'Offers', icon: ArrowRight },
    { id: 'menu', label: 'Menu', icon: Menu },
    { id: 'locations', label: 'Boutique', icon: MapPin },
    { id: 'franchise', label: 'Partner', icon: Handshake },
  ];

  const getBgColor = () => {
    switch (activePage) {
      case 'locations': return 'bg-prezzo-cream';
      case 'franchise': return 'bg-rose-50';
      case 'story': return 'bg-prezzo-red';
      default: return 'bg-prezzo-red';
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${getBgColor()} selection:bg-prezzo-yellow selection:text-prezzo-red relative`}>
      {/* ── Preloader & Navbar ─────────────────────── */}
      <PrezzoPreloader
        activePage={activePage}
        setActivePage={setActivePage}
        scrolled={scrolled}
        loading={loading}
        onDone={() => setLoading(false)}
      />

      {/* Global Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] noise-overlay"></div>

      {/* Mobile Floating Bottom Nav */}
      {!loading && (
        <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[1000] w-[90%] max-w-[400px]">
          <div className="bg-prezzo-red/95 backdrop-blur-2xl px-2 py-2 rounded-2xl flex justify-between items-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/20">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id as Page)}
                  className={`flex flex-col items-center justify-center py-2 px-4 rounded-xl transition-all duration-300 ${isActive ? 'bg-prezzo-yellow text-prezzo-red scale-110' : 'text-white/50'}`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'stroke-[3px]' : 'stroke-[2px]'}`} />
                  <span className={`text-[8px] font-black uppercase mt-1 tracking-widest ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {activePage === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="overflow-hidden"
          >
            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-32 pb-20 overflow-hidden text-center zigzag-bottom bg-prezzo-red">
              {/* Radial Depth Gradient */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05)_0%,_transparent_70%)] pointer-events-none"></div>

              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <span className="absolute top-[20%] left-[-10%] text-[30vw] font-black italic uppercase text-white/5 whitespace-nowrap animate-drift select-none">
                  MUMBAI SOUL
                </span>
              </div>

              <motion.h2
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-[14vw] md:text-[10vw] font-black italic uppercase leading-none tracking-tighter text-white mb-8 z-10 drop-shadow-2xl"
              >
                I'M CRAVING
              </motion.h2>

              <div className="relative w-full max-w-6xl h-[300px] md:h-[400px] flex justify-center items-center z-20">
                {[
                  { img: 'https://images.unsplash.com/photo-1593504049359-74330189a345?w=600', label: 'Paneer Chilly', rotate: '-12deg', pos: 'left-[2%] md:left-[5%]' },
                  { img: '/assets/product/Veg Bonanza pizza.png', label: 'BESTSELLER', rotate: '-2deg', pos: 'left-[15%] md:left-[28%]', highlight: true, scale: 1.2 },
                  { img: '/assets/product/Hyderabadi Veg pizza.jpeg', label: 'Schezwan Veg', rotate: '8deg', pos: 'right-[15%] md:right-[28%]' },
                  { img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600', label: 'Butter Chicken', rotate: '18deg', pos: 'right-[2%] md:right-[5%]' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: 0 }}
                    animate={{ scale: 1, rotate: item.rotate }}
                    transition={{ delay: 0.4 + i * 0.1, type: 'spring' }}
                    className={`absolute bg-white p-1.5 pb-4 md:p-3 md:pb-8 shadow-2xl cursor-pointer hover:z-50 hover:scale-110 hover:rotate-0 transition-transform duration-500 w-[120px] h-[160px] md:w-[280px] md:h-[360px] ${item.highlight ? 'border-2 md:border-4 border-prezzo-yellow z-40' : 'z-30'} ${item.pos}`}
                  >
                    <img src={item.img} alt={item.label} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <span className={`absolute bottom-1 md:bottom-2 left-1/2 -translate-x-1/2 text-[8px] md:text-[16px] font-black uppercase tracking-[0.2em] whitespace-nowrap ${item.highlight ? 'text-prezzo-red' : 'text-prezzo-ink'}`}>
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="mt-8 md:mt-12 z-10">
                  <span className="bg-prezzo-yellow text-prezzo-dark px-6 md:px-10 py-2 md:py-3 text-[14vw] md:text-[10vw] font-black italic uppercase leading-none tracking-tighter relative inline-block">
                    PIZZA
                    <span className="absolute bottom-[-15px] left-0 w-full h-[10px] bg-[radial-gradient(circle,_#fbbf24_3px,_transparent_3px)] bg-[length:20px_100%]"></span>
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActivePage('menu')}
                  className="bg-prezzo-yellow text-prezzo-red font-black px-10 py-4 rounded-2xl text-lg uppercase tracking-widest shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:-rotate-2 transition-all mt-10 z-50 flex items-center gap-4 group"
                >
                  EXPLORE MENU
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </motion.button>
              </motion.div>
            </section>

            {/* Power of One Section */}
            <section className="bg-prezzo-red py-16 md:py-24 px-4 md:px-10 text-white relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none">
                <span className="absolute top-[5%] right-[-5%] text-7xl md:text-[22vw] font-black italic uppercase text-prezzo-yellow/10 whitespace-nowrap animate-drift">
                  ONE RULES
                </span>
              </div>

              <div className="max-w-5xl mx-auto relative z-10">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-7xl font-black uppercase mb-12 md:mb-16 tracking-tighter leading-[0.8] text-center"
                >
                  THE <br /><span className="text-white italic">POWER</span> OF <span className="text-white italic">ONE.</span>
                </motion.h2>

                <div className="flex flex-col gap-10 md:gap-5">
                  {[
                    { rule: '01', sub: 'Rule No. 1', title: 'Italian Base, Indian Soul.', desc: 'Blending traditional Italian techniques with the bold spices of India. Founded in 2019 by Santosh Chaugule with a vision to celebrate both cultures.', align: 'start', rotate: '-1.5deg', color: 'bg-prezzo-yellow text-prezzo-red', accent: 'bg-prezzo-red' },
                    { rule: '02', sub: 'Rule No. 2', title: 'One Price, One Size.', desc: 'Our unique pricing model makes gourmet pizza accessible to everyone. Fixed pricing, no confusion, just premium taste and absolute value.', align: 'center', rotate: '1.5deg', color: 'bg-white text-prezzo-red', accent: 'bg-prezzo-red' },
                    { rule: '03', sub: 'Rule No. 3', title: 'JOURNEY START FROM MUMBAI', desc: 'What started in Wadala has evolved into a movement. From a passion-driven boutique to a thriving empire of 10+ locations across Maharashtra.', align: 'end', rotate: '-1deg', color: 'bg-prezzo-yellow text-prezzo-red', accent: 'bg-prezzo-red' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: item.align === 'start' ? -100 : item.align === 'end' ? 100 : 0, y: item.align === 'center' ? 50 : 0 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true }}
                      whileHover={{
                        scale: 1.05,
                        rotateY: item.align === 'start' ? 10 : -10,
                        rotateX: 5,
                        translateZ: 50,
                        zIndex: 50
                      }}
                      className={`w-full md:w-[80%] p-6 md:p-10 shadow-[15px_15px_50px_rgba(0,0,0,0.15)] transition-all duration-500 perspective-1000 ${item.color} ${item.align === 'start' ? 'self-start' : item.align === 'end' ? 'self-end' : 'self-center'
                        }`}
                      style={{
                        transformStyle: 'preserve-3d',
                        transform: `rotate(${item.rotate})`
                      }}
                    >
                      <div className="relative h-full flex flex-col justify-between" style={{ transform: 'translateZ(30px)' }}>
                        <div className="flex flex-col h-full">
                          <div className="flex items-center gap-4 mb-8">
                            <span className={`w-3 h-3 rounded-full ${item.accent} animate-pulse`}></span>
                            <h4 className="text-sm md:text-xl font-black uppercase tracking-[0.4em] opacity-40">{item.sub}</h4>
                          </div>

                          <div className="flex-1 relative">
                            {/* Oversized Background Number */}
                            <span className="absolute right-[-2%] top-[-10%] text-6xl md:text-[14rem] font-black italic uppercase leading-none opacity-[0.05] pointer-events-none select-none tracking-tighter" style={{ WebkitTextStroke: '2px currentColor' }}>
                              {item.rule}
                            </span>

                            <div className="relative z-10">
                              <h3 className="text-3xl md:text-5xl font-black italic tracking-tighter mb-6 leading-[0.9] uppercase max-w-xl">
                                {item.title}
                              </h3>
                              <p className="text-sm md:text-lg font-bold max-w-lg leading-relaxed opacity-90">
                                {item.desc}
                              </p>
                            </div>
                          </div>

                          <div className="mt-12 flex items-center gap-4 opacity-30">
                            <span className="h-[2px] w-12 bg-current"></span>
                            <span className="text-[10px] font-black tracking-[0.6em] uppercase">VERIFIED PROTOCOL // DESIGN_DOC_{item.rule}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mt-20 flex justify-center"
                >
                  <button
                    onClick={() => setActivePage('story')}
                    className="group flex flex-col items-center gap-4 text-white/40 hover:text-white transition-all cursor-pointer"
                  >
                    <span className="text-[10px] font-black uppercase tracking-[0.6em]">Discover the full blueprint</span>
                    <div className="w-16 h-16 rounded-full border-2 border-white/20 flex items-center justify-center group-hover:border-prezzo-yellow group-hover:bg-prezzo-yellow group-hover:text-prezzo-red transition-all group-hover:scale-110">
                      <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
                    </div>
                  </button>
                </motion.div>
              </div>
            </section>

            {/* Marquee */}
            <div className="bg-prezzo-yellow py-6 md:py-10 -rotate-3 w-[150%] -ml-[25%] overflow-hidden">
              <div className="flex whitespace-nowrap animate-marquee">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="text-2xl md:text-[5vw] font-black italic uppercase text-prezzo-red px-10">
                    ONE PRICE • ONE SIZE • PIZZA BOLE TOH PREZZO • INDIAN SOUL •
                  </span>
                ))}
              </div>
            </div>

            {/* Boutique Section */}
            <section className="bg-prezzo-red py-32 md:py-56 px-4 md:px-10 relative overflow-hidden zigzag-bottom min-h-[800px] md:min-h-[1100px]">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 text-white relative z-50">
                  <motion.h3
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter leading-none"
                  >
                    THE <br /> <span className="text-prezzo-yellow underline decoration-[10px] md:decoration-[15px] underline-offset-8">BOUTIQUES</span>
                  </motion.h3>
                  <p className="text-white/40 font-black uppercase text-[10px] tracking-[0.6em] mt-8 md:mb-4">EST. 2019 // @PREZZO_OFFICIAL</p>
                </div>

                <div className="relative z-10 -mx-4 md:-mx-10 overflow-hidden group">
                  <div className="flex animate-marquee hover:[animation-play-state:paused]">
                    {[...SOCIAL_VIDEOS, ...SOCIAL_VIDEOS].map((video, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex-shrink-0 w-[280px] md:w-[350px] aspect-[9/16] mx-4 relative rounded-3xl overflow-hidden shadow-2xl bg-prezzo-ink group/card"
                      >
                        {/* Instagram Header Overlay */}
                        <div className="absolute top-0 left-0 w-full p-4 flex items-center justify-between z-30 bg-gradient-to-b from-prezzo-ink/60 to-transparent">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full border-2 border-prezzo-yellow overflow-hidden p-0.5">
                              <img src="/assets/logo.png" className="w-full h-full object-contain bg-white rounded-full" />
                            </div>
                            <span className="text-white text-xs font-black uppercase tracking-widest">{video.user}</span>
                          </div>
                          <Instagram className="w-4 h-4 text-white opacity-60" />
                        </div>

                        {/* Video Content */}
                        <video
                          autoPlay loop muted playsInline preload="auto"
                          poster={video.poster}
                          className="w-full h-full object-cover"
                        >
                          <source src={video.url} type="video/mp4" />
                        </video>

                        {/* Instagram Footer Overlay */}
                        <div className="absolute bottom-0 left-0 w-full p-6 z-30 bg-gradient-to-t from-prezzo-ink/80 via-prezzo-ink/20 to-transparent">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="flex flex-col items-center gap-1">
                              <div className="w-6 h-6 flex items-center justify-center">
                                <svg className="w-6 h-6 text-white fill-white" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                              </div>
                              <span className="text-white text-[10px] font-black">{video.likes}</span>
                            </div>
                          </div>
                          <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-prezzo-yellow w-1/3 animate-pulse"></div>
                          </div>
                        </div>

                        {/* Hover Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center bg-prezzo-ink/20 opacity-0 group-hover/card:opacity-100 transition-opacity z-20">
                          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Offers Bento Grid */}
            <section className="py-20 md:py-32 px-4 md:px-10 bg-prezzo-red relative overflow-hidden">
              <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid md:grid-cols-3 gap-6 md:gap-8 auto-rows-[250px] md:auto-rows-[300px]">
                  {/* Card 1: Main Highlight (Dynamic) */}
                  <DynamicOfferCard
                    className="md:col-span-2 row-span-1"
                    onClick={() => setActivePage('offers')}
                    offers={[
                      { title: 'BUY 1 GET 1 FREE PIZZA', subtitle: 'WEDNESDAY SPECIAL // HQ-APPROVED', img: '/assets/product/Veg Bonanza pizza.png', badge: 'WEEKLY' },
                      { title: 'ZERO FRANCHISE FEE', subtitle: 'PARTNER WITH THE EMPIRE', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800', badge: 'PARTNERSHIP' },
                    ]}
                  />

                  {/* Card 2: Secondary (Dynamic) */}
                  <DynamicOfferCard
                    className="md:col-span-1 row-span-2"
                    onClick={() => setActivePage('offers')}
                    offers={[
                      { title: 'FREE GARLIC BREAD', subtitle: 'ON ORDERS ABOVE ₹599', img: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=800', badge: 'DAILY' },
                      { title: 'FREE DELIVERY', subtitle: 'WITHIN 3KM RADIUS', img: '/assets/product/Veg Bonanza pizza.png', badge: 'LOGISTICS' },
                    ]}
                  />

                  {/* Card 3: Third (Dynamic) */}
                  <DynamicOfferCard
                    className="md:col-span-1 row-span-1"
                    onClick={() => setActivePage('offers')}
                    offers={[
                      { title: '15% FLAT OFF', subtitle: 'CODE: FIRST15', img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800', badge: 'NEW USERS' },
                      { title: 'CASHBACK REWARDS', subtitle: 'FOR LOYALTY MEMBERS', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800', badge: 'ROYALTY' },
                    ]}
                  />

                  {/* Card 4: Small Extra (Dynamic) */}
                  <DynamicOfferCard
                    className="md:col-span-1 row-span-1"
                    onClick={() => setActivePage('offers')}
                    offers={[
                      { title: 'UNLIMITED FEAST', subtitle: 'STARTING AT ₹499', img: '/assets/product/Veg Bonanza pizza.png', badge: 'ULTIMATE' },
                      { title: 'PARTY PACKS', subtitle: 'SAVE UP TO 30%', img: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=800', badge: 'BULK' },
                    ]}
                  />
                </div>
              </div>
            </section>

            {/* Signature Selection */}
            <section className="bg-prezzo-dark py-32 md:py-64 px-4 md:px-10 relative overflow-hidden border-t border-white/5">
              <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-prezzo-ink/20 to-transparent"></div>
              <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                  <h2 className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter leading-none text-white">SIGNATURE <br /> <span className="text-prezzo-yellow drop-shadow-[0_10px_40px_rgba(251,191,36,0.3)]">SELECTION</span></h2>
                  <div className="text-right pb-4 border-b-4 border-prezzo-yellow">
                    <p className="text-prezzo-yellow/30 font-black uppercase text-[10px] tracking-[0.4em] mb-2">High Voltage Flavor</p>
                    <h4 className="text-white text-3xl font-black italic uppercase tracking-tighter">STONE BAKED</h4>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16">
                  {[
                    { name: 'Chicken Tandoori', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600', code: 'Signature No. 1' },
                    { name: 'Paneer Chilly', img: 'https://images.unsplash.com/photo-1593504049359-74330189a345?w=600', code: 'Bestseller', offset: true, isVeg: true },
                    { name: 'Butter Chicken', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600', code: 'Royal Taste' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className={`relative group ${item.offset ? 'md:translate-y-12' : ''}`}
                    >
                      <div className="bg-white rounded-[2rem] p-4 md:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.03),0_10px_15px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_100px_rgba(0,0,0,0.12)] border border-neutral-100/50 transition-all duration-700 ease-[0.16, 1, 0.3, 1]">
                        {/* Image Wrapper */}
                        <div className="relative aspect-square rounded-[2rem] overflow-hidden mb-6 shadow-inner bg-slate-50">
                          <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" referrerPolicy="no-referrer" />
                          <div className="absolute top-4 right-4 flex flex-col gap-2 scale-90 group-hover:scale-100 transition-transform duration-500">
                            <span className="bg-white/95 backdrop-blur-md text-prezzo-red px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest shadow-xl ring-1 ring-prezzo-ink/5">
                              {item.code}
                            </span>
                          </div>
                        </div>

                        {/* Text Content */}
                        <div className="px-2 pb-2">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="text-2xl font-black italic uppercase tracking-tighter text-slate-900 leading-none">{item.name}</h4>
                            <div className="flex gap-1">
                              {item.isVeg && (
                                <span className="w-4 h-4 border-2 border-green-600 rounded-sm flex items-center justify-center p-[2px]">
                                  <span className="w-full h-full bg-green-600 rounded-full"></span>
                                </span>
                              )}
                            </div>
                          </div>
                          <p className="text-slate-500 font-bold text-[11px] leading-relaxed mb-8 uppercase tracking-wide opacity-80">
                            Mumbai spice meets Roman dough. The ultimate bestseller.
                          </p>

                          <div className="flex flex-col gap-6">
                            <div className="flex flex-col">
                              <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1 opacity-50">Starting at</span>
                              <span className="text-3xl font-black text-slate-900 tracking-tighter">₹149<span className="text-sm opacity-50 ml-1">/-</span></span>
                            </div>

                            <div className="grid grid-cols-2 gap-3 pb-2 border-t border-slate-100 pt-6">
                              <a href="https://www.swiggy.com/" target="_blank" rel="noopener noreferrer" className="bg-[#FC8019] text-white py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:scale-[1.03] transition-all shadow-[0_10px_20px_rgba(252,128,25,0.2)]">
                                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                                Swiggy
                              </a>
                              <a href="https://www.zomato.com/" target="_blank" rel="noopener noreferrer" className="bg-[#CB202D] text-white py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:scale-[1.03] transition-all shadow-[0_10px_20px_rgba(203,32,45,0.2)]">
                                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                                Zomato
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )
        }

        {
          activePage === 'story' && (
            <motion.div
              key="story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-prezzo-red py-0 px-0 text-white overflow-hidden"
            >
              {/* Hero Section */}
              <section className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-32 pb-20 overflow-hidden text-center zigzag-bottom bg-prezzo-red">
                {/* Background Aesthetic Layers */}
                <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
                  <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[30vw] font-black italic uppercase text-white/5 whitespace-nowrap select-none leading-none -ml-20">
                    BORN IN BOMBAY
                  </div>
                  <div className="absolute top-0 right-0 p-10 flex flex-col items-end gap-2 text-prezzo-yellow/20 font-mono text-[10px] tracking-widest uppercase">
                    <span>COORD: 19.0178° N, 72.8478° E</span>
                    <span>PROTOCOL: BP_V1_STORY</span>
                  </div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10 w-full mb-20 md:mb-32">
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-block bg-prezzo-yellow text-prezzo-red px-8 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.5em] mb-12 shadow-xl ring-4 ring-white/5"
                  >
                    EST. 2019 // BORN IN MUMBAI
                  </motion.span>
                  <h2 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                    OUR <br /> <span className="text-prezzo-yellow">BLUEPRINT</span>
                  </h2>
                </div>

                <div className="relative w-full h-[400px] md:h-[600px] mt-12 mb-20">
                  <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-x-0 top-0 h-full"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1600&q=80"
                      alt="The Kitchen"
                      className="w-full h-full object-cover grayscale opacity-40 mix-blend-screen"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-prezzo-red via-transparent to-prezzo-red/80"></div>

                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="max-w-3xl"
                    >
                      <Quote className="w-12 h-12 text-prezzo-yellow mb-8 mx-auto opacity-40" />
                      <p className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter leading-tight mb-8">
                        "What started with a single oven in Wadala became a mission to revolutionize Mumbai's pizza soul."
                      </p>
                      <span className="text-prezzo-yellow font-black uppercase tracking-[0.3em] text-sm md:text-lg">
                        — Santosh Chaugule, Founder
                      </span>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* Founder Section */}
              <section className="py-32 md:py-64 bg-white text-prezzo-red relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-prezzo-yellow"></div>
                <div className="max-w-7xl mx-auto px-4 md:px-10">
                  <div className="grid md:grid-cols-2 gap-20 items-center">
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="relative"
                    >
                      <div className="absolute -top-10 -left-10 w-40 h-40 bg-prezzo-yellow/10 rounded-full blur-3xl"></div>
                      <h3 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter leading-none mb-12">
                        THE <br /> <span className="text-prezzo-yellow outline-text-red">VISIONARY</span>
                      </h3>
                      <div className="space-y-8 text-prezzo-ink">
                        <p className="text-xl md:text-2xl font-bold leading-relaxed">
                          In 2019, Santosh Chaugule looked at the landscape of Mumbai's food scene and saw a gap. While Italian pizza was celebrated, it often lacked the boldness that Indian palates craved.
                        </p>
                        <p className="text-lg md:text-xl font-medium opacity-80 leading-relaxed">
                          Prezzo Pizzeria was born from this singular obsession: crafting an authentic Roman base that could hold its own against the intense, vibrant spices of India. No compromises, just pure culinary fusion.
                        </p>
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="relative aspect-[4/5] bg-prezzo-cream rounded-2xl overflow-hidden shadow-4xl group"
                    >
                      <img
                        src="https://images.unsplash.com/photo-1581339399838-2a120c18bba3?auto=format&fit=crop&w=800&q=80"
                        alt="Handcrafting Dough"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-prezzo-red/10 group-hover:bg-transparent transition-colors"></div>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* The Three Pillars (Rules Explored) */}
              <section className="py-32 md:py-64 bg-prezzo-dark relative overflow-hidden border-t border-white/5">
                <div className="absolute inset-0 pointer-events-none opacity-20">
                  <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 md:px-10">
                  <h3 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter leading-none text-white text-center mb-32">
                    CORE <br /> <span className="text-prezzo-yellow">PROTOCOLS</span>
                  </h3>

                  <div className="grid md:grid-cols-3 gap-10">
                    {[
                      {
                        num: '01',
                        title: 'Roman Foundation',
                        desc: 'Our dough undergoes a precise 48-hour cold fermentation process, resulting in a crust that is light, airy, and authentically Roman.',
                        icon: '🍕'
                      },
                      {
                        num: '02',
                        title: 'Mumbai Spirit',
                        desc: 'Every topping is a tribute to the streets of Mumbai. From Schezwan paneer to Butter Chicken, we bring high-voltage flavor to every slice.',
                        icon: '🌶️'
                      },
                      {
                        num: '03',
                        title: 'Radical Value',
                        desc: "Gourmet shouldn't be a luxury. Our 'One Price' model ensures that the highest quality is accessible to every pizza lover.",
                        icon: '💎'
                      }
                    ].map((pillar, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                        className="p-10 border border-white/10 rounded-2xl hover:border-prezzo-yellow transition-colors group"
                      >
                        <span className="text-8xl font-black italic opacity-5 group-hover:opacity-20 transition-opacity mb-4 block">
                          {pillar.num}
                        </span>
                        <div className="text-4xl mb-6">{pillar.icon}</div>
                        <h4 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-6 text-prezzo-yellow">
                          {pillar.title}
                        </h4>
                        <p className="text-white/60 font-bold leading-relaxed">
                          {pillar.desc}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* The Expansion Section */}
              <section className="py-32 md:py-64 bg-prezzo-red relative overflow-hidden zigzag-bottom">
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/20 to-transparent"></div>
                <div className="max-w-7xl mx-auto px-4 md:px-10 text-center">
                  <motion.h3
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="text-6xl md:text-[12vw] font-black italic uppercase tracking-tighter leading-none mb-16"
                  >
                    BEYOND <br /> <span className="text-prezzo-yellow">WADALA</span>
                  </motion.h3>
                  <p className="text-2xl md:text-4xl font-black italic uppercase tracking-tighter opacity-80 mb-20 max-w-4xl mx-auto">
                    Today, Prezzo is a movement. With over 10 strategic locations across Maharashtra, we are just getting started. Each boutique is a temple of pizza craft.
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                      { label: 'LOCATIONS', val: '10+' },
                      { label: 'HAPPY SOULS', val: '500K+' },
                      { label: 'PIZZAS BAKED', val: '1.2M' },
                      { label: 'ESTABLISHED', val: '2019' }
                    ].map((stat, i) => (
                      <div key={i} className="flex flex-col items-center">
                        <span className="text-prezzo-yellow text-4xl md:text-6xl font-black italic mb-2 tracking-tighter">{stat.val}</span>
                        <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em]">{stat.label}</span>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActivePage('menu')}
                    className="bg-prezzo-yellow text-prezzo-red font-black px-12 py-5 rounded-sm text-xl uppercase tracking-[0.2em] shadow-2xl hover:-rotate-2 transition-all mt-32"
                  >
                    CONTINUE THE JOURNEY
                  </motion.button>
                </div>
              </section>
            </motion.div>
          )
        }


        {
          activePage === 'offers' && (
            <OffersPage
              onBack={() => setActivePage('home')}
              onRedeem={() => setActivePage('menu')}
            />
          )
        }
        {
          activePage === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-prezzo-red py-0 px-0 text-white overflow-x-hidden min-h-screen"
            >
              {/* Category Filters */}
              <div className="sticky top-0 z-[100] bg-prezzo-red/80 backdrop-blur-3xl border-b border-white/5 px-4 md:px-10 py-6">
                <div className="max-w-7xl mx-auto flex gap-3 overflow-x-auto no-scrollbar pb-2">
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          const section = document.getElementById(cat.id);
                          if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="flex items-center gap-3 px-6 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all whitespace-nowrap bg-white/5 border-2 border-white/5 text-white/40 hover:border-prezzo-yellow/40 hover:text-white"
                      >
                        <Icon className="w-4 h-4" />
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Menu Header Section */}
              <div className="bg-prezzo-red py-32 md:py-48 px-4 md:px-10 relative overflow-hidden text-center border-b border-white/5">
                {/* Background Aesthetic Layers */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08)_0%,_transparent_80%)] pointer-events-none"></div>
                <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-black italic uppercase text-white/5 whitespace-nowrap select-none leading-none">
                    PREZZO
                  </div>
                  <div className="absolute bottom-10 left-10 flex flex-col gap-2 text-white/10 font-mono text-[8px] tracking-[0.5em] uppercase">
                    <span>VERIFIED_RECIPE_AUTHENTIC_20XX</span>
                    <span>FLAVOR_INTENSITY_MAX</span>
                  </div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                  <h2 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-none text-white mb-8 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                    THE <br /> <span className="text-prezzo-yellow">MENU</span>
                  </h2>
                  <div className="inline-block relative">
                    <div className="absolute -inset-4 bg-prezzo-yellow/20 blur-2xl rounded-full"></div>
                    <p className="relative text-prezzo-yellow/60 font-black uppercase tracking-[0.6em] text-xs md:text-sm bg-white/5 px-8 py-3 rounded-full mx-auto w-fit border border-prezzo-yellow/20 backdrop-blur-md">
                      Roman Dough ● Mumbai Magic ● Stone Baked
                    </p>
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto py-20 md:py-32 px-4 md:px-10">
                {Object.entries(MENU_DATA).map(([category, items]) => (
                  <section key={category} id={category} className="mb-32 scroll-mt-32">
                    <div className="flex items-center gap-6 mb-16">
                      <h3 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white whitespace-nowrap">
                        {category}
                      </h3>
                      <div className="h-[2px] w-full bg-gradient-to-r from-prezzo-yellow/20 to-transparent"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14">
                      {items.map((item, i) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="group relative bg-white/5 border border-white/5 rounded-[3rem] p-5 shadow-2xl hover:bg-white/[0.08] transition-all hover:translate-y-[-8px] flex flex-col h-full"
                        >
                          {/* Image Container */}
                          <div className="relative aspect-square rounded-[2rem] overflow-hidden mb-8 shadow-inner bg-slate-50/10">
                            <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" />
                            <div className="absolute top-4 right-4 flex flex-col gap-2">
                              {item.isBestseller && (
                                <span className="bg-prezzo-yellow text-prezzo-red px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-xl ring-1 ring-white/10">
                                  BESTSELLER
                                </span>
                              )}
                              <span className={`w-4 h-4 border-2 ${item.isVeg ? 'border-green-500' : 'border-red-500'} rounded-sm flex items-center justify-center p-[2px] bg-white/90 shadow-md ml-auto`}>
                                <span className={`w-full h-full rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`}></span>
                              </span>
                            </div>
                          </div>

                          <div className="px-4 pb-4 flex flex-col flex-1">
                            <h4 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-white group-hover:text-prezzo-yellow transition-colors leading-none mb-4">
                              {item.name}
                            </h4>

                            <p className="text-white/40 text-[11px] font-bold uppercase leading-relaxed tracking-widest mb-10 min-h-[3rem]">
                              {item.description || "Crafted with our signature Roman dough and fresh ingredients."}
                            </p>

                            <div className="mt-auto pt-8 border-t border-white/5 space-y-8">
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-1">Starting At</span>
                                <span className="text-3xl font-black text-prezzo-yellow tracking-tighter">
                                  ₹{item.price}<span className="text-sm opacity-40 ml-1">/-</span>
                                </span>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <a href="https://www.swiggy.com/" target="_blank" rel="noopener noreferrer" className="bg-[#FC8019] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:scale-[1.05] transition-all shadow-xl active:scale-95">
                                  Swiggy
                                </a>
                                <a href="https://www.zomato.com/" target="_blank" rel="noopener noreferrer" className="bg-[#CB202D] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:scale-[1.05] transition-all shadow-xl active:scale-95">
                                  Zomato
                                </a>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </motion.div>
          )
        }

        {
          activePage === 'locations' && (
            <motion.div
              key="locations"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-prezzo-cream py-24 md:py-48 px-4 md:px-10 text-prezzo-red min-h-screen overflow-x-hidden"
            >
              <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="relative mb-24 md:mb-56">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-block bg-prezzo-red text-prezzo-yellow px-8 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.5em] mb-12 shadow-xl"
                  >
                    EST. 2019 // BORN IN MUMBAI
                  </motion.div>
                  <div className="relative">
                    <h2 className="text-5xl md:text-9xl font-black italic uppercase tracking-tighter leading-[0.8] text-prezzo-red relative z-10 mix-blend-multiply opacity-90">
                      THE<br /> BOUTIQUES
                    </h2>
                    <span className="absolute top-[30%] left-0 text-7xl md:text-[20vw] font-black italic uppercase text-prezzo-yellow/20 whitespace-nowrap pointer-events-none -translate-y-1/2">
                      LOCATIONS
                    </span>
                  </div>
                  <p className="text-prezzo-red/60 font-black tracking-[0.8em] uppercase text-xs md:text-sm mt-12 bg-prezzo-red/5 inline-block px-4 py-2">
                    A CULINARY MOVEMENT ACROSS MAHARASHTRA
                  </p>
                </div>

                {/* Locations List */}
                <div className="space-y-0">
                  {BOUTIQUES.map((loc, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group relative border-b-2 border-prezzo-red/10 py-10 md:py-32 cursor-pointer overflow-hidden"
                    >
                      {/* Boutique Image */}
                      <div className="relative md:absolute md:right-[5%] md:top-1/2 md:-translate-y-1/2 w-full md:w-[320px] h-[240px] md:h-[420px] rounded-2xl md:rounded-3xl overflow-hidden mb-8 md:mb-0 shadow-2xl transition-all duration-700 md:opacity-0 md:group-hover:opacity-100 md:scale-95 md:group-hover:scale-100 border-4 md:border-8 border-white z-0">
                        <img src={loc.img} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-prezzo-red/20 to-transparent"></div>
                      </div>

                      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
                        <div className="flex-1">
                          <div className="flex items-center gap-6 mb-4">
                            <span className="text-prezzo-red/30 font-black text-2xl md:text-4xl italic group-hover:text-prezzo-yellow transition-colors">{loc.code}</span>
                            <div className="h-[2px] w-12 bg-prezzo-red/20 group-hover:w-24 group-hover:bg-prezzo-red transition-all duration-500"></div>
                          </div>
                          <h3 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter group-hover:text-prezzo-red transition-all leading-none">
                            {loc.name}
                          </h3>
                          <p className="text-prezzo-red/80 font-black uppercase text-xs md:text-lg tracking-[0.4em] mt-8 flex items-center group-hover:translate-x-4 transition-transform">
                            <MapPin className="w-5 h-5 mr-3 text-prezzo-red flex-shrink-0" />
                            {loc.desc}
                          </p>
                          {loc.phone && (
                            <p className="text-prezzo-red/80 font-black uppercase text-xs md:text-lg tracking-[0.4em] mt-4 flex items-center group-hover:translate-x-4 transition-transform">
                              <Phone className="w-5 h-5 mr-3 text-prezzo-red flex-shrink-0" />
                              {loc.phone}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col items-start md:items-end">
                          <motion.a
                            href={loc.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, rotate: -1 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-prezzo-red text-prezzo-yellow px-8 py-5 rounded-2xl shadow-2xl hover:bg-prezzo-ink transition-all group flex flex-col items-center md:items-end"
                          >
                            <div className="flex items-center gap-3 font-black uppercase text-[14px] md:text-[16px] tracking-widest mb-1">
                              VISIT BOUTIQUE
                              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </div>
                            <div className="text-[10px] md:text-[11px] font-black uppercase tracking-widest opacity-60">
                              Open Daily: 11AM — 11PM
                            </div>
                          </motion.a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )
        }

        {
          activePage === 'franchise' && (
            <motion.div
              key="franchise"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-prezzo-red py-32 md:py-64 px-4 md:px-10 text-white min-h-screen relative overflow-hidden"
            >
              {/* Cinematic Background Layer */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(251,191,36,0.1)_0%,_transparent_60%)]"></div>
              <div className="absolute inset-0 pointer-events-none opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '100px 100px' }}></div>
              <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

              <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 md:mb-40 group">
                  <div className="relative">
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-prezzo-yellow/40 font-black uppercase tracking-[0.8em] text-[10px] block mb-6 px-1 border-l-2 border-prezzo-yellow/30 ml-1"
                    >
                      EXPANSION PROTOCOL // 2025
                    </motion.span>
                    <motion.h2
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-6xl md:text-[10rem] font-black italic uppercase tracking-tighter leading-[0.8] mb-4 text-white drop-shadow-2xl"
                    >
                      THE RED <br /> <span className="text-prezzo-yellow drop-shadow-[0_20px_50px_rgba(251,191,36,0.5)]">EMPIRE</span>
                    </motion.h2>
                  </div>
                  <div className="text-center md:text-right border-prezzo-yellow/20 pt-12 md:pt-0">
                    <div className="inline-block px-10 py-6 border-2 border-prezzo-yellow/10 bg-white/5 backdrop-blur-md rounded-2xl">
                      <p className="text-[10px] font-black uppercase tracking-[0.6em] mb-4 text-prezzo-yellow/60">SYSTEM STATUS: SECURE ACCESS</p>
                      <h4 className="text-white text-5xl md:text-7xl font-black italic tracking-tighter leading-none">JOIN THE <br /> <span className="text-prezzo-yellow border-b-8 border-prezzo-yellow/20 inline-block mt-2">SCALE</span></h4>
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white/5 backdrop-blur-3xl p-8 md:p-24 rounded-[4rem] border border-white/10 shadow-[0_100px_200px_rgba(0,0,0,0.4)] max-w-5xl mx-auto relative overflow-hidden group/form"
                >
                  {/* Scanning Glow Effect */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-prezzo-yellow/40 to-transparent animate-pulse group-hover/form:h-2 transition-all"></div>

                  <div className="mb-20 md:mb-24 text-center">
                    <span className="text-prezzo-yellow font-black uppercase tracking-[0.5em] text-[12px] mb-6 block opacity-80">STRATEGIC INQUIRY PROTOCOL</span>
                    <h3 className="text-4xl md:text-6xl font-black italic uppercase mb-4 tracking-tighter text-white drop-shadow-xl">DOSSIER <span className="text-prezzo-yellow">SUBMISSION</span></h3>
                    <p className="text-white/30 font-bold uppercase text-[10px] tracking-[0.4em] bg-white/5 inline-block px-8 py-2 rounded-full mt-4">High Intent // Verified Entities Only</p>
                  </div>

                  <form className="space-y-12 md:space-y-16" onSubmit={(e) => { e.preventDefault(); alert('Dossier Received. HQ will decrypt shortly.'); }}>
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                      <div className="space-y-4 group/input">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-prezzo-yellow/40 px-6 group-focus-within/input:text-prezzo-yellow transition-colors">FULL IDENTITY</label>
                        <input type="text" placeholder="NAME" className="w-full bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl text-white font-black text-lg focus:outline-none focus:border-prezzo-yellow/40 focus:bg-white/10 transition-all placeholder:text-white/10" required />
                      </div>
                      <div className="space-y-4 group/input">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-prezzo-yellow/40 px-6 group-focus-within/input:text-prezzo-yellow transition-colors">PRIMARY SIGNAL</label>
                        <input type="tel" placeholder="PHONE" className="w-full bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl text-white font-black text-lg focus:outline-none focus:border-prezzo-yellow/40 focus:bg-white/10 transition-all placeholder:text-white/10" required />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                      <div className="space-y-4 group/input">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-prezzo-yellow/40 px-6 group-focus-within/input:text-prezzo-yellow transition-colors">ELECTRONIC MAIL</label>
                        <input type="email" placeholder="EMAIL@HQ.COM" className="w-full bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl text-white font-black text-lg focus:outline-none focus:border-prezzo-yellow/40 focus:bg-white/10 transition-all placeholder:text-white/10" required />
                      </div>
                      <div className="space-y-4 group/input">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-prezzo-yellow/40 px-6 group-focus-within/input:text-prezzo-yellow transition-colors">CURRENT BASE (CITY)</label>
                        <input type="text" placeholder="MUMBAI, PUNE, ETC." className="w-full bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl text-white font-black text-lg focus:outline-none focus:border-prezzo-yellow/40 focus:bg-white/10 transition-all placeholder:text-white/10" required />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                      <div className="space-y-4 group/input">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-prezzo-yellow/40 px-6 group-focus-within/input:text-prezzo-yellow transition-colors">INVESTMENT POWER</label>
                        <div className="relative">
                          <select className="w-full bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl text-white font-black text-lg focus:outline-none focus:border-prezzo-yellow/40 focus:bg-white/10 transition-all appearance-none cursor-pointer" required>
                            <option value="" disabled selected className="bg-prezzo-ink text-white">SELECT RANGE</option>
                            <option value="25-50L" className="bg-prezzo-ink text-white text-lg font-black">₹25L - ₹50L</option>
                            <option value="50-75L" className="bg-prezzo-ink text-white text-lg font-black">₹50L - ₹75L</option>
                            <option value="75L+" className="bg-prezzo-ink text-white text-lg font-black">₹75L+</option>
                          </select>
                          <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-prezzo-yellow/40 group-focus-within/input:text-prezzo-yellow">
                            <ArrowRight className="rotate-90 w-5 h-5" />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4 group/input">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-prezzo-yellow/40 px-6 group-focus-within/input:text-prezzo-yellow transition-colors">PREFERRED TERRITORY</label>
                        <input type="text" placeholder="TARGET LOCATION" className="w-full bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl text-white font-black text-lg focus:outline-none focus:border-prezzo-yellow/40 focus:bg-white/10 transition-all placeholder:text-white/10" required />
                      </div>
                    </div>

                    <div className="space-y-4 group/input">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-prezzo-yellow/40 px-6 group-focus-within/input:text-prezzo-yellow transition-colors">BUSINESS BACKGROUND & MISSION BRIEF</label>
                      <textarea rows={4} placeholder="TELL US ABOUT YOUR EXPERIENCE AND WHY YOU WANT TO JOIN THE SCALE..." className="w-full bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl text-white font-black text-lg focus:outline-none focus:border-prezzo-yellow/40 focus:bg-white/10 transition-all placeholder:text-white/10" required></textarea>
                    </div>

                    <button type="submit" className="group/btn relative bg-prezzo-yellow text-prezzo-red font-black w-full py-10 md:py-12 rounded-3xl uppercase tracking-[1em] text-xl md:text-2xl hover:scale-[1.02] transition-all shadow-[0_50px_100px_rgba(251,191,36,0.3)] active:scale-95">
                      <span className="relative z-10">INITIATE PROTOCOL</span>
                      <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity"></div>
                    </button>
                  </form>
                </motion.div>
              </div>
            </motion.div>
          )
        }
        {activePage === 'faq' && (
          <LegalPage
            title="FREQUENT QUESTIONS"
            subtitle="INTEL HUB"
            onBack={() => setActivePage('home')}
            content={[
              { q: "ARE YOUR PIZZAS 100% AUTHENTIC?", a: "ABSOLUTELY. EVERY DOUGH IS HAND-STRETCHED AND TOPPED WITH PREMIUM INGREDIENTS SOURCED FROM OUR VERIFIED NETWORK." },
              { q: "WHAT IS THE 'RED SOUL' PHILOSOPHY?", a: "IT IS OUR COMMITMENT TO BOLD FLAVORS, CULINARY EXCELLENCE, AND THE UNYIELDING SPIRIT OF MUMBAI'S STREET FOOD REIMAGINED." },
              { q: "HOW FAST IS THE EMPIRE'S DELIVERY?", a: "WE OPERATE A 3KM RADIUS PROTOCOL TO ENSURE EVERY PIZZA REACHES YOUR BASE IN PEAK CONDITION. USUALLY WITHIN 30-40 MINUTES." },
              { q: "CAN I JOIN THE SCALE AS A PARTNER?", a: "YES. VISIT OUR 'PARTNER' SECTION TO SUBMIT YOUR STRATEGIC DOSSIER FOR HQ REVIEW." }
            ]}
          />
        )}

        {activePage === 'terms' && (
          <LegalPage
            title="TERMS & CONDITIONS"
            subtitle="PROTOCOL // LEGAL"
            onBack={() => setActivePage('home')}
            content={[
              { q: "LAST UPDATED", a: "APRIL 2026" },
              { q: "1. WEBSITE USAGE", a: "WELCOME TO THE PREZZO PIZZA WEBSITE. BY ACCESSING OR USING OUR WEBSITE, YOU AGREE TO THE FOLLOWING TERMS AND CONDITIONS. PLEASE READ THEM CAREFULLY.\n\nTHIS WEBSITE IS INTENDED TO PROVIDE CUSTOMERS WITH INFORMATION ABOUT PREZZO PIZZA, INCLUDING MENU ITEMS, OFFERS, STORE DETAILS, AND ORDERING LINKS.\n\nBY USING THIS WEBSITE, YOU AGREE:\n- TO USE IT ONLY FOR LAWFUL PURPOSES\n- NOT TO MISUSE WEBSITE CONTENT OR ATTEMPT UNAUTHORIZED ACCESS\n- NOT TO COPY OR REPRODUCE CONTENT WITHOUT PERMISSION\n\nPREZZO PIZZA RESERVES THE RIGHT TO MODIFY WEBSITE CONTENT AT ANY TIME WITHOUT PRIOR NOTICE." },
              { q: "2. ORDERING POLICY", a: "CURRENTLY, PREZZO PIZZA DOES NOT ACCEPT DIRECT ORDERS THROUGH THIS WEBSITE. ALL FOOD ORDERS ARE PROCESSED ONLY VIA OUR OFFICIAL PARTNERS: ZOMATO, SWIGGY.\n\nWHEN YOU CLICK ON THESE PLATFORMS, YOU WILL BE REDIRECTED TO THEIR RESPECTIVE WEBSITES/APPS. ORDERS PLACED THERE ARE GOVERNED BY THEIR POLICIES, PRICING, DELIVERY TIMELINES, AND AVAILABILITY.\n\nPREZZO PIZZA IS NOT RESPONSIBLE FOR:\n- PAYMENT PROCESSING ON THIRD-PARTY PLATFORMS\n- DELIVERY DELAYS\n- ORDER CANCELLATIONS BY DELIVERY PARTNERS" },
              { q: "3. MENU & PRICING DISCLAIMER", a: "MENU ITEMS DISPLAYED ON THE WEBSITE ARE FOR INFORMATIONAL PURPOSES ONLY. ACTUAL AVAILABILITY AND PRICING MAY VARY DEPENDING ON:\n- LOCATION\n- PLATFORM (ZOMATO / SWIGGY)\n- ONGOING OFFERS\n- SEASONAL CHANGES\n\nPLEASE REFER TO THE RESPECTIVE ORDERING PLATFORM FOR FINAL PRICING." },
              { q: "4. INTELLECTUAL PROPERTY RIGHTS", a: "ALL CONTENT ON THIS WEBSITE INCLUDING LOGO, IMAGES, TEXT, BRANDING ELEMENTS, AND MENU PRESENTATION BELONGS TO PREZZO PIZZA AND MAY NOT BE REUSED WITHOUT PERMISSION." },
              { q: "5. EXTERNAL LINKS", a: "OUR WEBSITE MAY CONTAIN LINKS TO THIRD-PARTY PLATFORMS SUCH AS ZOMATO AND SWIGGY. PREZZO PIZZA IS NOT RESPONSIBLE FOR THEIR PRIVACY POLICIES, SERVICE QUALITY, PAYMENT HANDLING, OR DELIVERY OPERATIONS. USERS ARE ENCOURAGED TO REVIEW THEIR POLICIES SEPARATELY BEFORE PLACING ORDERS." },
              { q: "6. LIMITATION OF LIABILITY", a: "PREZZO PIZZA WILL NOT BE LIABLE FOR ANY DIRECT OR INDIRECT DAMAGES ARISING FROM:\n- WEBSITE INTERRUPTIONS\n- EXTERNAL ORDERING PLATFORM ISSUES\n- INCORRECT INFORMATION DISPLAYED TEMPORARILY\n- TECHNICAL ERRORS BEYOND OUR CONTROL" },
              { q: "7. UPDATES TO TERMS", a: "PREZZO PIZZA RESERVES THE RIGHT TO UPDATE THESE TERMS & CONDITIONS AT ANY TIME. CONTINUED USE OF THE WEBSITE IMPLIES ACCEPTANCE OF REVISED TERMS." }
            ]}
          />
        )}

        {activePage === 'delivery' && (
          <LegalPage
            title="DELIVERY POLICY"
            subtitle="PROTOCOL // LOGISTICS"
            onBack={() => setActivePage('home')}
            content={[
              { q: "LAST UPDATED", a: "APRIL 2026" },
              { q: "1. ORDERING CHANNELS", a: "THANK YOU FOR VISITING PREZZO PIZZA 🍕. PLEASE READ OUR DELIVERY POLICY CAREFULLY.\n\nPREZZO PIZZA CURRENTLY ACCEPTS ORDERS ONLY THROUGH OFFICIAL DELIVERY PARTNERS: ZOMATO, SWIGGY. WE DO NOT ACCEPT DIRECT DELIVERY ORDERS THROUGH OUR WEBSITE AT THIS TIME." },
              { q: "2. DELIVERY RESPONSIBILITY", a: "ALL DELIVERIES ARE HANDLED BY ZOMATO AND SWIGGY DELIVERY PARTNERS. DELIVERY TIME, AVAILABILITY, AND SERVICE COVERAGE DEPEND ENTIRELY ON THESE PLATFORMS.\n\nPREZZO PIZZA IS NOT RESPONSIBLE FOR:\n- LATE DELIVERIES\n- RIDER AVAILABILITY ISSUES\n- ORDER TRACKING PROBLEMS\n- DELIVERY CANCELLATIONS BY PLATFORMS" },
              { q: "3. DELIVERY CHARGES", a: "DELIVERY CHARGES ARE DETERMINED BY ZOMATO AND SWIGGY BASED ON DISTANCE, DEMAND, OFFERS, AND PLATFORM POLICIES. PLEASE CHECK FINAL CHARGES ON THEIR APPS BEFORE CONFIRMING YOUR ORDER." },
              { q: "4. ORDER ISSUES & COMPLAINTS", a: "FOR DELIVERY-RELATED COMPLAINTS SUCH AS MISSING ITEMS, LATE DELIVERY, OR WRONG ADDRESS HANDLING, CUSTOMERS SHOULD CONTACT THE PLATFORM USED FOR ORDERING. HOWEVER, FOR FOOD QUALITY CONCERNS, YOU MAY CONTACT PREZZO PIZZA DIRECTLY VIA OUR CUSTOMER CARE DETAILS." }
            ]}
          />
        )}

        {activePage === 'care' && (
          <LegalPage
            title="CUSTOMER CARE"
            subtitle="PROTOCOL // SUPPORT"
            onBack={() => setActivePage('home')}
            content={[
              { q: "CONTACT INFORMATION", a: "BRAND NAME: PREZZO PIZZA\nCUSTOMER SUPPORT EMAIL: SUPPORT@PREZZOPIZZA.COM\nPHONE NUMBER: +91 91361 41142\nBUSINESS HOURS: 11:00 AM – 11:00 PM (DAILY)" },
              { q: "ORDER SUPPORT", a: "IF YOUR ORDER WAS PLACED VIA:\n- ZOMATO → CONTACT ZOMATO SUPPORT INSIDE THEIR APP\n- SWIGGY → CONTACT SWIGGY SUPPORT INSIDE THEIR APP\n\nFOR FOOD QUALITY FEEDBACK OR RESTAURANT-RELATED QUERIES, FEEL FREE TO CONTACT US DIRECTLY." },
              { q: "FEEDBACK & SUGGESTIONS", a: "WE VALUE YOUR FEEDBACK AND CONTINUOUSLY WORK TO IMPROVE OUR FOOD AND SERVICE EXPERIENCE. YOU CAN CONTACT US FOR:\n- MENU SUGGESTIONS\n- PARTNERSHIP OPPORTUNITIES\n- CATERING INQUIRIES\n- FRANCHISE INTEREST\n- GENERAL QUESTIONS\n\nWE TYPICALLY RESPOND WITHIN 24–48 HOURS." }
            ]}
          />
        )}

        {activePage === 'privacy' && (
          <LegalPage
            title="PRIVACY POLICY"
            subtitle="PROTOCOL // PRIVACY"
            onBack={() => setActivePage('home')}
            content={[
              { q: "LAST UPDATED", a: "APRIL 2026" },
              { q: "1. INFORMATION WE COLLECT", a: "PREZZO PIZZA VALUES YOUR PRIVACY AND IS COMMITTED TO PROTECTING YOUR PERSONAL INFORMATION. CURRENTLY, WE DO NOT COLLECT SENSITIVE PERSONAL INFORMATION DIRECTLY THROUGH THIS WEBSITE.\n\nHOWEVER, WE MAY COLLECT LIMITED INFORMATION SUCH AS:\n- NAME (IF SUBMITTED VIA CONTACT FORMS)\n- EMAIL ADDRESS\n- PHONE NUMBER\n- FEEDBACK MESSAGES\n- BASIC VISITOR ANALYTICS DATA (LIKE BROWSER TYPE, DEVICE, PAGES VISITED)\n\nTHIS INFORMATION HELPS US IMPROVE OUR SERVICES AND CUSTOMER EXPERIENCE." },
              { q: "2. ORDERING THROUGH THIRD-PARTY PLATFORMS", a: "PREZZO PIZZA DOES NOT ACCEPT ORDERS DIRECTLY ON THIS WEBSITE. WHEN YOU PLACE AN ORDER VIA SWIGGY OR ZOMATO, YOU ARE INTERACTING WITH THEIR PLATFORMS. THEIR PRIVACY POLICIES APPLY TO PAYMENTS, DELIVERY TRACKING, AND PERSONAL INFORMATION SUBMITTED DURING ORDERING." },
              { q: "3. HOW WE USE YOUR INFORMATION", a: "IF YOU CONTACT US THROUGH OUR WEBSITE, WE MAY USE YOUR INFORMATION TO:\n- RESPOND TO CUSTOMER INQUIRIES\n- IMPROVE FOOD QUALITY AND SERVICES\n- PROVIDE SUPPORT ASSISTANCE\n- SHARE IMPORTANT UPDATES\n\nWE DO NOT SELL, RENT, OR TRADE YOUR PERSONAL INFORMATION WITH THIRD PARTIES." },
              { q: "4. COOKIES AND WEBSITE ANALYTICS", a: "OUR WEBSITE MAY USE COOKIES OR ANALYTICS TOOLS TO UNDERSTAND VISITOR BEHAVIOR AND IMPROVE PERFORMANCE. YOU CAN DISABLE COOKIES ANYTIME THROUGH YOUR BROWSER SETTINGS." },
              { q: "5. DATA PROTECTION", a: "PREZZO PIZZA TAKES REASONABLE TECHNICAL AND ADMINISTRATIVE MEASURES TO PROTECT YOUR INFORMATION FROM UNAUTHORIZED ACCESS, MISUSE, DISCLOSURE, OR ALTERATION. NO WEBSITE TRANSMISSION OVER THE INTERNET IS COMPLETELY SECURE." },
              { q: "6. THIRD-PARTY LINKS", a: "OUR WEBSITE MAY CONTAIN LINKS TO EXTERNAL PLATFORMS SUCH AS SWIGGY, ZOMATO, AND SOCIAL MEDIA. ONCE YOU LEAVE OUR WEBSITE, THEIR PRIVACY POLICIES APPLY." },
              { q: "7. CHILDREN’S PRIVACY", a: "PREZZO PIZZA DOES NOT KNOWINGLY COLLECT PERSONAL INFORMATION FROM CHILDREN UNDER THE AGE OF 13. IF SUCH INFORMATION IS DISCOVERED, WE WILL DELETE IT IMMEDIATELY." },
              { q: "8. POLICY UPDATES", a: "WE MAY UPDATE THIS PRIVACY POLICY OCCASIONALLY TO REFLECT WEBSITE IMPROVEMENTS, SERVICE UPDATES, OR LEGAL REQUIREMENTS." },
              { q: "9. CONTACT US", a: "📞 PHONE: +91 91361 41142\n📧 EMAIL: SUPPORT@PREZZOPIZZA.COM\n🕒 BUSINESS HOURS: 11:00 AM – 11:00 PM (DAILY)" }
            ]}
          />
        )}
      </AnimatePresence >

      {/* Footer */}
      <footer className="bg-prezzo-red border-t border-prezzo-yellow/20 text-prezzo-yellow py-20 md:py-40 px-4 md:px-10 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <span className="absolute bottom-0 left-0 text-[15vw] font-black italic uppercase text-white/5 whitespace-nowrap">
            MUMBAI HQ
          </span>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 md:gap-32">
            <div>
              <h5 className="text-4xl md:text-6xl font-black uppercase mb-8 md:mb-12 tracking-widest italic text-white flex flex-col">
                <span>THE</span>
                <span className="text-prezzo-yellow">RED SOUL.</span>
              </h5>
              <p className="text-prezzo-yellow/60 mb-12 md:mb-20 max-w-sm font-medium leading-relaxed text-xl md:text-2xl italic">
                Founded by Santosh Chaugule. Visit our Boutiques today.
              </p>
              <div className="flex space-x-6">
                <Instagram className="w-8 h-8 text-prezzo-yellow/40 hover:text-prezzo-yellow cursor-pointer transition-colors" />
                <Mail className="w-8 h-8 text-prezzo-yellow/40 hover:text-prezzo-yellow cursor-pointer transition-colors" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-12">
              <div>
                <h5 className="text-3xl md:text-4xl font-black uppercase mb-8 md:mb-10 tracking-[0.2em] text-white">Join the Pulse</h5>
                <form className="flex flex-col md:flex-row gap-4 max-w-md mb-12">
                  <input
                    type="email"
                    placeholder="YOUR@EMAIL.COM"
                    className="bg-white/5 border border-prezzo-yellow/20 px-8 py-5 rounded-sm focus:ring-4 focus:ring-prezzo-yellow w-full font-black text-lg md:text-xl outline-none text-white"
                  />
                  <button type="submit" className="bg-prezzo-yellow text-prezzo-red font-black px-10 py-5 rounded-sm uppercase text-sm hover:scale-105 transition-all">
                    JOIN
                  </button>
                </form>
              </div>
              <div>
                <h5 className="text-3xl md:text-4xl font-black uppercase mb-8 md:mb-10 tracking-[0.2em] text-white">Support</h5>
                <ul className="space-y-4">
                  {[
                    { name: 'FAQ', page: 'faq' },
                    { name: 'Terms & Conditions', page: 'terms' },
                    { name: 'Delivery Policy', page: 'delivery' },
                    { name: 'Privacy Policy', page: 'privacy' },
                    { name: 'Customer Care', page: 'care' }
                  ].map((link) => (
                    <li key={link.page}>
                      <button
                        onClick={() => { setActivePage(link.page as any); window.scrollTo(0, 0); }}
                        className="text-prezzo-yellow/60 hover:text-prezzo-yellow font-black uppercase tracking-widest text-[10px] transition-colors"
                      >
                        {link.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-12 flex items-center space-x-4 text-prezzo-yellow/30 font-black text-[9px] tracking-[0.5em] uppercase border-t border-white/5 pt-12">
              <span>© 2026 PREZZO HQ</span>
              <span className="w-1 h-1 bg-prezzo-yellow/20 rounded-full"></span>
              <span>AUTHENTIC BRAND DOC</span>
            </div>
          </div>
        </div>
      </footer >

      {/* WhatsApp Floating Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-28 right-6 md:bottom-8 md:right-8 z-[1000] flex flex-col items-end"
      >
        {/* Tooltip / Prompt bubble */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.5, duration: 0.4 }}
          className="bg-white text-slate-800 text-xs font-black py-2.5 px-4 rounded-2xl shadow-2xl mb-3 mr-1 border border-neutral-100 flex items-center gap-2 select-none"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span>Order on WhatsApp!</span>
        </motion.div>

        {/* WhatsApp Main Button */}
        <motion.a
          href="https://wa.me/919136141142?text=Hello!%20I%20would%20like%20to%20order%20pizza%20from%20Prezzo%20Pizza."
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1, rotate: 3 }}
          whileTap={{ scale: 0.9 }}
          className="bg-[#25D366] text-white p-4 md:p-5 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center relative hover:bg-[#20ba5a] transition-colors group"
        >
          {/* Subtle pulse circles for glowing effect */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping"></span>

          <svg
            className="w-7 h-7 md:w-8 md:h-8 fill-current relative z-10"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.37 5.054L2 22l5.122-1.343a9.927 9.927 0 0 0 4.887 1.28c5.508 0 9.99-4.478 9.991-9.985 0-2.67-1.04-5.18-2.93-7.07a9.9 9.9 0 0 0-7.058-2.882zm-.004 1.834c2.178.002 4.225.85 5.762 2.39a8.106 8.106 0 0 1 2.388 5.76c-.001 4.507-3.67 8.174-8.18 8.174a8.156 8.156 0 0 1-4.162-1.127l-.3-.178-3.094.81.825-3.01-.197-.314a8.14 8.14 0 0 1-1.246-4.354c0-4.506 3.67-8.173 8.178-8.173H12zm-1.802 3.19c-.2-.045-.43.023-.62.155-.19.13-.5.42-.5.853s.25.864.31.96c.06.096 1.25 1.91 3.03 2.68 1.48.64 1.78.51 2.1.48.32-.03.73-.3 1.03-.58.3-.28.4-.58.4-.78s-.05-.38-.25-.48c-.2-.1-.7-.35-.8-.39-.1-.04-.25-.06-.35.09s-.4.49-.5.6c-.1.11-.2.12-.4.02-.2-.1-.85-.31-1.62-1-1.2-.5-1.5-.7-1.6-.9-.1-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.12.13-.2.2-.33a.5.5 0 0 0-.05-.47c-.05-.1-.45-1.08-.62-1.48-.17-.4-.36-.45-.53-.45z" />
          </svg>
        </motion.a>
      </motion.div>
    </div>
  );
}
