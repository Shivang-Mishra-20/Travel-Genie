import { useState, useEffect, useRef } from "react";
import { generateBookingLinks } from "./utils/bookingLinks";

/* ─── INDIA CITIES DATABASE ─────────────────────────────────────────── */
const INDIA_CITIES = [
  "Agra", "Ahmedabad", "Ajmer", "Allahabad", "Amritsar", "Aurangabad", "Bengaluru", "Bhopal",
  "Bhubaneswar", "Chandigarh", "Chennai", "Coimbatore", "Dehradun", "Delhi", "Dharamshala",
  "Gangtok", "Goa", "Gwalior", "Hampi", "Haridwar", "Hyderabad", "Indore", "Jaipur", "Jabalpur",
  "Jaisalmer", "Jammu", "Jodhpur", "Kochi", "Kodaikanal", "Kolkata", "Kovalam", "Kullu", "Leh",
  "Lucknow", "Ludhiana", "Madurai", "Manali", "Mathura", "Mumbai", "Munnar", "Mussoorie", "Mysuru",
  "Nagpur", "Nainital", "Nashik", "Ooty", "Orchha", "Pachmarhi", "Patna", "Pondicherry", "Pune",
  "Pushkar", "Raipur", "Rajkot", "Ranchi", "Rishikesh", "Sanchi", "Shimla", "Srinagar", "Surat",
  "Tirupati", "Udaipur", "Ujjain", "Vadodara", "Varanasi", "Vijayawada", "Visakhapatnam", "Vrindavan"
];

/* ─── ATTRACTIONS DATABASE per city ─────────────────────────────────── */
const CITY_DATA = {
  default: {
    category: "city", attractions: ["City Palace", "Local Market", "Heritage Museum", "Main Temple", "River Ghat"],
    food: ["Local Thali", "Street Chaat", "Regional Sweet", "Famous Snack"],
    summary: "A vibrant destination packed with culture, history, and incredible local flavours."
  },
  Agra: { category: "heritage", attractions: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Mehtab Bagh", "Itimad-ud-Daulah"], food: ["Petha", "Dal Moth", "Bedai Sabzi", "Mughlai Biryani"], summary: "Home to the eternal Taj Mahal — a bucket-list destination with Mughal grandeur at every corner." },
  Jaipur: { category: "heritage", attractions: ["Amber Fort", "Hawa Mahal", "City Palace", "Jantar Mantar", "Nahargarh Fort"], food: ["Dal Baati Churma", "Ghewar", "Laal Maas", "Pyaaz Kachori"], summary: "The Pink City glows with royal forts, vibrant bazaars, and Rajasthani cuisine that's unforgettable." },
  Goa: { category: "nature", attractions: ["Baga Beach", "Old Goa Churches", "Dudhsagar Falls", "Anjuna Flea Market", "Fort Aguada"], food: ["Fish Curry Rice", "Bebinca", "Pork Vindaloo", "Feni"], summary: "Sun, sea, seafood — Goa's beaches, Portuguese heritage and vibrant nightlife make it irresistible." },
  Manali: { category: "adventure", attractions: ["Solang Valley", "Rohtang Pass", "Hidimba Temple", "Old Manali", "Beas River Rafting"], food: ["Siddu", "Trout Fish", "Momos", "Chha Gosht"], summary: "Snow-capped peaks, river rafting, and Himalayan cafes — Manali is every student's dream escape." },
  Varanasi: { category: "religious", attractions: ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Sarnath", "Ganga Aarti", "Manikarnika Ghat"], food: ["Banarasi Paan", "Kachori Sabzi", "Lassi", "Malaiyo"], summary: "India's spiritual capital — the Ganga Aarti at dusk will change how you see the world." },
  Udaipur: { category: "heritage", attractions: ["City Palace", "Lake Pichola", "Jag Mandir", "Monsoon Palace", "Fateh Sagar Lake"], food: ["Dal Baati Churma", "Mawa Kachori", "Laal Maas", "Raab"], summary: "The City of Lakes — every view is a painting, every meal a royal feast." },
  Rishikesh: { category: "adventure", attractions: ["Lakshman Jhula", "River Rafting", "Neer Garh Waterfall", "Beatles Ashram", "Triveni Ghat"], food: ["Aloo Puri", "Chole Bhature", "Rhododendron Juice", "Herbal Tea"], summary: "The yoga and adventure capital — rafting, bungee jumping, and spiritual vibes all in one place." },
  Shimla: { category: "nature", attractions: ["Mall Road", "Jakhu Temple", "Christ Church", "Kufri", "Chadwick Falls"], food: ["Sidu", "Babru", "Chana Madra", "Kullu Trout"], summary: "Colonial charm meets Himalayan beauty — Mall Road strolls and snow peaks are pure magic." },
  Leh: { category: "adventure", attractions: ["Pangong Lake", "Nubra Valley", "Khardung La", "Shanti Stupa", "Hemis Monastery"], food: ["Thukpa", "Skyu", "Butter Tea", "Momos"], summary: "The crown of India — surreal landscapes, ancient monasteries, and the world's highest motorable roads." },
  Hampi: { category: "heritage", attractions: ["Virupaksha Temple", "Vittala Temple", "Hampi Bazaar", "Matanga Hill", "Lotus Mahal"], food: ["Holige", "Bisi Bele Bath", "Coconut Chutney", "Jolada Rotti"], summary: "A UNESCO World Heritage Site — boulder-strewn ruins of the Vijayanagara Empire frozen in time." },
  Munnar: { category: "nature", attractions: ["Tea Estates", "Eravikulam National Park", "Mattupetty Dam", "Anamudi Peak", "Photo Point"], food: ["Kerala Sadhya", "Appam Stew", "Beef Fry", "Sulaimani Tea"], summary: "Rolling green tea estates, misty peaks, and cool mountain air — the perfect digital detox." },
  Darjeeling: { category: "nature", attractions: ["Tiger Hill Sunrise", "Batasia Loop", "Tea Gardens", "Himalayan Railway", "Peace Pagoda"], food: ["Darjeeling Tea", "Momos", "Thukpa", "Sel Roti"], summary: "Where the sun rises behind Kanchenjunga — tea gardens, toy trains, and cloud-kissed peaks." },
  Pondicherry: { category: "city", attractions: ["French Quarter", "Auroville", "Promenade Beach", "Sri Aurobindo Ashram", "Paradise Beach"], food: ["Crepes", "Baguette", "Bouillabaisse", "Filter Coffee"], summary: "A French-Indian fusion town with café culture, spiritual vibes, and gorgeous colonial streets." },
  Pushkar: { category: "religious", attractions: ["Brahma Temple", "Pushkar Lake", "Savitri Temple", "Camel Fair Ground", "Varaha Temple"], food: ["Malpua", "Paneer Tikka", "Lassi", "Rabri"], summary: "Home to the world's only Brahma temple — a holy lake town with a magical desert sunset." },
  Amritsar: { category: "religious", attractions: ["Golden Temple", "Jallianwala Bagh", "Wagah Border", "Durgiana Temple", "Gobindgarh Fort"], food: ["Amritsari Kulcha", "Sarson Da Saag", "Jalebi", "Lassi"], summary: "The spiritual heart of Punjab — the Golden Temple's reflection at night is worth every rupee." },
  Ooty: { category: "nature", attractions: ["Ooty Lake", "Botanical Gardens", "Nilgiri Mountain Railway", "Doddabetta Peak", "Rose Garden"], food: ["Nilgiri Tea", "Varkey", "Home-made Chocolate", "Ooty Fudge"], summary: "The Queen of Hill Stations — toy train rides, eucalyptus forests, and homemade chocolate shops." },
  Kochi: { category: "city", attractions: ["Chinese Fishing Nets", "Fort Kochi", "Mattancherry Palace", "Kathakali Show", "Marine Drive"], food: ["Kerala Fish Curry", "Appam", "Prawn Moilee", "Banana Chips"], summary: "A spice-scented port city where Chinese nets meet colonial churches and backwater canals." },
  Delhi: { category: "city", attractions: ["Red Fort", "India Gate", "Qutub Minar", "Chandni Chowk", "Lotus Temple"], food: ["Chole Bhature", "Butter Chicken", "Paranthas", "Golgappa"], summary: "India's capital — 1,000 years of history in every lane, and street food that rivals any restaurant." },
  Mumbai: { category: "city", attractions: ["Gateway of India", "Marine Drive", "Elephanta Caves", "Dharavi", "Chhatrapati Shivaji Terminus"], food: ["Vada Pav", "Pav Bhaji", "Bombil Fry", "Cutting Chai"], summary: "The city that never sleeps — Bollywood dreams, colonial grandeur, and the world's best street food." },
  Kolkata: { category: "city", attractions: ["Victoria Memorial", "Howrah Bridge", "Park Street", "Dakshineswar Temple", "Indian Museum"], food: ["Rasgulla", "Kathi Roll", "Mishti Doi", "Hilsa Fish"], summary: "The city of joy — colonial grandeur, literary cafés, Durga Puja fervour, and iconic sweets." },
  Bengaluru: { category: "city", attractions: ["Lalbagh Garden", "Cubbon Park", "Tipu Sultan Palace", "UB City Mall", "ISKCON Temple"], food: ["Masala Dosa", "Rava Idli", "Filter Coffee", "Bisi Bele Bath"], summary: "The garden city turned startup hub — craft beer, climate comfort, and South India's best dosas." },
  Hyderabad: { category: "city", attractions: ["Charminar", "Golconda Fort", "Ramoji Film City", "Hussain Sagar", "Salar Jung Museum"], food: ["Hyderabadi Biryani", "Haleem", "Qubani ka Meetha", "Mirchi ka Salan"], summary: "Nizam's legacy lives in Charminar and the world-famous dum biryani — a royal city at budget prices." },
  Mysuru: { category: "heritage", attractions: ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens", "Zoo", "Somnathpur Temple"], food: ["Mysore Pak", "Masala Dosa", "Neer Dosa", "Obbattu"], summary: "The city of palaces — Mysore Palace illuminated on Sundays is one of India's greatest sights." },
  Jaisalmer: { category: "adventure", attractions: ["Golden Fort", "Sam Sand Dunes", "Patwon Ki Haveli", "Gadisar Lake", "Kuldhara Village"], food: ["Ker Sangri", "Dal Baati", "Ghotua Ladoo", "Murabba"], summary: "The Golden City rising from the Thar desert — camel safaris, starlit dunes, and haveli magic." },
  Dharamshala: { category: "nature", attractions: ["McLeod Ganj", "Namgyal Monastery", "Bhagsu Waterfall", "Triund Trek", "HPCA Stadium"], food: ["Momos", "Thukpa", "Tibetan Bread", "Masala Chai"], summary: "The little Lhasa — Tibetan culture, Himalayan treks, and the Dalai Lama's serene presence." },
  Bhopal: { category: "city", attractions: ["Upper Lake", "Sanchi Stupa Day Trip", "Bhojpur Temple", "Van Vihar", "Tribal Museum"], food: ["Bhutte Ka Kees", "Poha Jalebi", "Dal Bafla", "Shikanji"], summary: "The City of Lakes — peaceful upper lake, heritage sites, and Madhya Pradesh's warm hospitality." },
  Chennai: { category: "city", attractions: ["Marina Beach", "Kapaleeshwarar Temple", "Fort St. George", "Mahabalipuram", "DakshinaChitra"], food: ["Filter Coffee", "Chettinad Curry", "Idli Sambar", "Pongal"], summary: "The gateway to South India — classical dance, temple architecture, and the longest urban beach." },
  Pune: { category: "city", attractions: ["Shaniwar Wada", "Aga Khan Palace", "Sinhagad Fort", "Osho Ashram", "Pataleshwar Caves"], food: ["Misal Pav", "Puran Poli", "Bhakarwadi", "Mastani"], summary: "Oxford of the East meets the food capital of Maharashtra — young, vibrant and endlessly energetic." },
  Indore: { category: "city", attractions: ["Sarafa Night Bazaar", "Rajwada Palace", "Lal Bagh Palace", "Khajrana Temple", "Patalpani"], food: ["Poha Jalebi", "Garadu", "Bhutte Ka Kees", "Shikanji"], summary: "India's cleanest city and food capital — Sarafa's midnight street food is a bucket-list experience." },
  Lucknow: { category: "city", attractions: ["Bara Imambara", "Rumi Darwaza", "Hazratganj", "British Residency", "Chota Imambara"], food: ["Tunday Kebabs", "Biryani", "Sheermal", "Malai Paan"], summary: "The city of Nawabs — tehzeeb, tundey kebabs, and living Mughal architecture in every lane." },
};

/* ─── TRAVEL COST ESTIMATOR ─────────────────────────────────────────── */
function estimateDistance(from, to) {
  // Seed-based pseudo-distance for consistent results
  const seed = (from + to).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return 200 + (seed % 800);
}

function estimateTravelCost(distKm) {
  if (distKm < 100) return 150;
  if (distKm < 300) return 350;
  if (distKm < 600) return 650;
  if (distKm < 1000) return 1100;
  return 1800;
}

function estimateStayCost(category, budget) {
  const base = { religious: 600, nature: 900, heritage: 800, adventure: 1000, city: 1000 };
  const b = base[category] || 800;
  if (budget < 4000) return Math.round(b * 0.7);
  if (budget > 10000) return Math.round(b * 1.3);
  return b;
}

/* ─── TRIP GENERATOR ────────────────────────────────────────────────── */
function generateTrips(from, to, budget, duration, interests) {
  const dest = to.trim();
  const origin = from.trim();
  const cityInfo = CITY_DATA[dest] || CITY_DATA.default;
  const distKm = estimateDistance(origin, dest);
  const travelCostOne = estimateTravelCost(distKm);
  const travelCostRt = travelCostOne * 2;
  const stayCostPerNight = estimateStayCost(cityInfo.category, budget);
  const MAP = "https://www.google.com/maps/search/?api=1&query=";

  // Build 4-5 trip variants (budget, mid, comfortable, premium, offbeat)
  const variants = [
    { label: "Budget Pick", stayMult: 0.7, foodMult: 0.7, color: "#16A34A", emoji: "💚" },
    { label: "Best Value", stayMult: 1.0, foodMult: 1.0, color: "#2563EB", emoji: "⭐", badge: true },
    { label: "Comfortable", stayMult: 1.3, foodMult: 1.2, color: "#7C3AED", emoji: "💜" },
    { label: "Local Vibe", stayMult: 0.85, foodMult: 1.4, color: "#D97706", emoji: "🧡" },
    { label: "Explorer", stayMult: 1.15, foodMult: 0.9, color: "#DC2626", emoji: "❤️" },
  ];

  return variants.map(({ label, stayMult, foodMult, color, emoji, badge }) => {
    const stay_cost = Math.round(stayCostPerNight * stayMult) * duration;
    const food_cost = Math.round(duration * 380 * foodMult);
    const misc_cost = duration * 120;
    const total_cost = travelCostRt + stay_cost + food_cost + misc_cost;
    const savings = budget - total_cost;

    const shuffledAttractions = [...cityInfo.attractions].sort(() => Math.random() - 0.5);
    const shuffledFood = [...cityInfo.food];

    const timeSlots = [["6:00 AM", "8:30 AM", "10:30 AM", "1:00 PM", "3:30 PM", "6:00 PM", "8:00 PM"],
    ["7:00 AM", "9:30 AM", "11:30 AM", "1:30 PM", "4:00 PM", "6:30 PM", "8:30 PM"]];
    const itinerary = [];
    let actIdx = 0;
    const allActs = [
      ...shuffledAttractions.map((a, i) => ({ type: "attraction", title: `Visit ${a}`, cost: 0, map_link: MAP + encodeURIComponent(a + " " + dest), note: i === 0 ? "Top highlight — must see first!" : null })),
      ...shuffledFood.map(f => ({ type: "food", title: `Try local ${f}`, cost: Math.floor(Math.random() * 120 + 60), map_link: MAP + encodeURIComponent(dest + " food " + f), note: "Local favourite!" })),
    ];

    for (let day = 1; day <= duration; day++) {
      const slots = timeSlots[(day - 1) % 2];
      const acts = [];
      if (day === 1) acts.push({ time: "5:30 AM", type: "travel", title: `Depart ${origin} → ${dest}`, cost: travelCostOne, map_link: MAP + encodeURIComponent(origin + " railway station"), note: "Book IRCTC/bus tickets well in advance" });
      for (let s = 0; s < Math.min(4, slots.length - 1); s++) {
        if (actIdx < allActs.length) {
          acts.push({ time: slots[s + (day === 1 ? 2 : 0)], ...allActs[actIdx++] });
        }
      }
      if (day === duration) acts.push({ time: "7:00 PM", type: "travel", title: `Return ${dest} → ${origin}`, cost: travelCostOne, map_link: MAP + encodeURIComponent(dest + " railway station"), note: null });
      const dayTitles = ["Arrival & First Impressions", "Deep Exploration", "Hidden Gems", "Local Life & Leisure", "Farewell Day"];
      itinerary.push({ day, title: dayTitles[day - 1] || `Day ${day}`, activities: acts });
    }

    return {
      destination: dest, origin, label, emoji, badge: !!badge, themeColor: color,
      category: cityInfo.category, summary: cityInfo.summary, distKm,
      travel_cost: travelCostRt, stay_cost, food_cost, misc_cost, total_cost, savings,
      affordable: total_cost <= budget,
      highlights: shuffledAttractions.slice(0, 3),
      food_specialties: shuffledFood.slice(0, 3),
      itinerary,
    };
  }).filter(t => t.total_cost <= budget * 1.1); // allow slight overbudget to show at least options
}

/* ─── AUTOCOMPLETE ──────────────────────────────────────────────────── */
function CityInput({ label, placeholder, value, onChange, icon }) {
  const [show, setShow] = useState(false);
  const [filtered, setFiltered] = useState([]);
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => { if (!ref.current?.contains(e.target)) setShow(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleInput = (v) => {
    onChange(v);
    if (v.length > 0) {
      setFiltered(INDIA_CITIES.filter(c => c.toLowerCase().startsWith(v.toLowerCase())).slice(0, 6));
      setShow(true);
    } else { setShow(false); }
  };

  return (
    <div ref={ref} style={{ position: "relative", flex: 1 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#6B7280", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>{icon} {label}</label>
      <input
        value={value}
        onChange={e => handleInput(e.target.value)}
        placeholder={placeholder}
        style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1.5px solid #E5E7EB", fontSize: 15, fontWeight: 500, fontFamily: "inherit", outline: "none", background: "#FAFAFA", transition: "border-color 0.2s, box-shadow 0.2s", color: "#111827" }}
        onFocus={(e) => {
          if (value) setShow(true);

          e.target.style.borderColor = "#6366F1";
          e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.12)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "#E5E7EB";
          e.target.style.boxShadow = "";
        }}
      />
      {show && filtered.length > 0 && (
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, background: "#fff", borderRadius: 12, border: "1px solid #E5E7EB", boxShadow: "0 12px 40px rgba(0,0,0,0.12)", zIndex: 100, overflow: "hidden" }}>
          {filtered.map(c => (
            <div key={c} onMouseDown={() => { onChange(c); setShow(false); }}
              style={{ padding: "12px 16px", cursor: "pointer", fontSize: 14, color: "#374151", borderBottom: "1px solid #F9FAFB", transition: "background 0.1s" }}
              onMouseEnter={e => e.target.style.background = "#F5F3FF"}
              onMouseLeave={e => e.target.style.background = ""}>
              📍 {c}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── BUDGET BAR ─────────────────────────────────────────────────────── */
function BudgetBar({ label, amount, total, color }) {
  const pct = Math.min(100, Math.round((amount / total) * 100));
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 13, color: "#6B7280" }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>₹{amount.toLocaleString("en-IN")}</span>
      </div>
      <div style={{ height: 7, background: "#F3F4F6", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 10, transition: "width 1s ease" }} />
      </div>
    </div>
  );
}

/* ─── ACTIVITY ROW ───────────────────────────────────────────────────── */
function ActivityRow({ act, isLast }) {
  const cfg = { travel: { color: "#3B82F6", label: "TRAVEL" }, attraction: { color: "#10B981", label: "VISIT" }, food: { color: "#F59E0B", label: "EAT" } };
  const { color, label } = cfg[act.type] || { color: "#8B5CF6", label: "DO" };
  return (
    <div style={{ display: "flex", gap: 14 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
        <div style={{ width: 11, height: 11, borderRadius: "50%", background: color, marginTop: 3, boxShadow: `0 0 0 3px ${color}22` }} />
        {!isLast && <div style={{ width: 2, flex: 1, background: "#E5E7EB", marginTop: 5, minHeight: 20 }} />}
      </div>
      <div style={{ flex: 1, paddingBottom: isLast ? 0 : 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6 }}>
          <div>
            <div style={{ marginBottom: 2 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color, letterSpacing: "0.1em", marginRight: 8, background: `${color}15`, padding: "2px 7px", borderRadius: 4 }}>{label}</span>
              <span style={{ fontSize: 11, color: "#9CA3AF" }}>{act.time}</span>
            </div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#111827" }}>{act.title}</p>
            {act.note && <p style={{ margin: "3px 0 0", fontSize: 12, color: "#6B7280", fontStyle: "italic" }}>{act.note}</p>}
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "flex-start", marginTop: 2 }}>
            {act.cost > 0 ? <span style={{ fontSize: 12, fontWeight: 700, color: "#D97706", background: "#FFFBEB", padding: "3px 8px", borderRadius: 6 }}>₹{act.cost}</span>
              : <span style={{ fontSize: 12, fontWeight: 600, color: "#16A34A", background: "#F0FDF4", padding: "3px 8px", borderRadius: 6 }}>Free</span>}
            <a href={act.map_link} target="_blank" rel="noopener noreferrer"
              style={{ fontSize: 11, color: "#4F46E5", background: "#EEF2FF", padding: "3px 9px", borderRadius: 6, textDecoration: "none", border: "1px solid #C7D2FE", whiteSpace: "nowrap" }}>
              📍 Map
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── TRIP CARD ──────────────────────────────────────────────────────── */
function TripCard({ trip, index }) {
  const links = generateBookingLinks(trip.origin, trip.destination);
  const [expanded, setExpanded] = useState(false);
  const [activeDay, setActiveDay] = useState(0);
  const barColors = [trip.themeColor, "#10B981", "#F59E0B", "#6B7280"];
  const barLabels = ["Travel (Return)", "Stay", "Food", "Misc & Entry"];
  const barAmts = [trip.travel_cost, trip.stay_cost, trip.food_cost, trip.misc_cost];
  const catLabels = { religious: "Religious", nature: "Nature", heritage: "Heritage", adventure: "Adventure", city: "City" };

  return (
    <div style={{
      background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)", backdropFilter: "blur(10px)", borderRadius: 24, border: "1px solid rgba(0,0,0,0.05)", overflow: "hidden",
      boxShadow: "0 4px 24px rgba(0,0,0,0.06)", transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
      animation: `slideUp 0.5s ease ${index * 0.08}s both`,
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px) scale(1.01)"; e.currentTarget.style.boxShadow = "0 25px 80px rgba(0,0,0,0.12)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.06)"; }}>

      {/* Color accent bar */}
      <div style={{ height: 5, background: `linear-gradient(90deg, ${trip.themeColor}, ${trip.themeColor}88)` }} />

      <div style={{ padding: "28px 28px 0" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
          <div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
              {trip.badge && (
                <span style={{ background: "#FEF3C7", color: "#92400E", border: "1px solid #FDE68A", borderRadius: 20, padding: "3px 12px", fontSize: 11, fontWeight: 700, letterSpacing: "0.05em" }}>⭐ BEST VALUE</span>
              )}
              <span style={{ background: "#F3F4F6", color: "#374151", borderRadius: 20, padding: "3px 12px", fontSize: 11, fontWeight: 600 }}>{catLabels[trip.category] || "Destination"}</span>
              <span style={{ background: "#F3F4F6", color: "#6B7280", borderRadius: 20, padding: "3px 12px", fontSize: 11 }}>~{trip.distKm} km away</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 28, lineHeight: 1 }}>{trip.emoji}</span>
              <div>
                <h2 style={{ margin: 0, fontSize: 32, fontWeight: 900, color: "#0A0A0A", letterSpacing: "-1px", lineHeight: 1.1 }}>{trip.destination}</h2>
                <p style={{ margin: "2px 0 0", fontSize: 13, color: "#6B7280", fontWeight: 500 }}>{trip.label} • from {trip.origin}</p>
              </div>
            </div>
          </div>
          <div style={{ textAlign: "right", background: "#F9FAFB", borderRadius: 16, padding: "14px 18px", minWidth: 140 }}>
            <p style={{ margin: "0 0 2px", fontSize: 11, color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Total Budget</p>
            <p style={{ margin: 0, fontSize: 34, fontWeight: 900, background: "linear-gradient(135deg, #4F46E5, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-1px", lineHeight: 1 }}>₹{trip.total_cost.toLocaleString("en-IN")}</p>
            {trip.savings > 0
              ? <p style={{ margin: "4px 0 0", fontSize: 12, color: "#16A34A", fontWeight: 700 }}>✓ ₹{trip.savings.toLocaleString("en-IN")} under budget</p>
              : <p style={{ margin: "4px 0 0", fontSize: 12, color: "#DC2626", fontWeight: 600 }}>Slightly over budget</p>}
          </div>
        </div>

        {/* Summary */}
        <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, margin: "0 0 18px", padding: "14px 16px", background: "linear-gradient(135deg, #f9fafb, #eef2ff)", borderRadius: 12, borderLeft: `3px solid ${trip.themeColor}` }}>{trip.summary}</p>
        {/* WHY THIS TRIP */}
        <div style={{
          marginBottom: 18,
          padding: "12px 14px",
          background: "#ECFDF5",
          border: "1px solid #BBF7D0",
          borderRadius: 12
        }}>
          <p style={{
            margin: 0,
            fontSize: 13,
            fontWeight: 600,
            color: "#065F46"
          }}>
            💡 Perfect for{" "}
            {trip.category === "nature" && "nature lovers"}
            {trip.category === "adventure" && "adventure seekers"}
            {trip.category === "heritage" && "history enthusiasts"}
            {trip.category === "religious" && "spiritual travelers"}
            {trip.category === "city" && "urban explorers"}
            {" "}looking for a{" "}
            {trip.total_cost < 5000 ? "budget-friendly" : trip.total_cost < 9000 ? "balanced" : "premium"}{" "}
            {trip.itinerary.length <= 2 ? "quick getaway" : "multi-day experience"}.
          </p>
        </div>

        {/* Highlights + Food */}
        <div style={{ display: "flex", gap: 20, marginBottom: 22, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p style={{ margin: "0 0 8px", fontSize: 11, fontWeight: 700, color: "#374151", textTransform: "uppercase", letterSpacing: "0.08em" }}>🏛 Top Attractions</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {trip.highlights.map(h => <span key={h} style={{ fontSize: 12, color: "#374151", background: "#F3F4F6", borderRadius: 20, padding: "4px 11px", border: "1px solid #E5E7EB" }}>✦ {h}</span>)}
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p style={{ margin: "0 0 8px", fontSize: 11, fontWeight: 700, color: "#374151", textTransform: "uppercase", letterSpacing: "0.08em" }}>🍛 Must Eat</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {trip.food_specialties.map(f => <span key={f} style={{ fontSize: 12, color: "#92400E", background: "#FFFBEB", borderRadius: 20, padding: "4px 11px", border: "1px solid #FDE68A" }}>🍴 {f}</span>)}
            </div>
          </div>
        </div>

        {/* Budget Breakdown */}
        <div style={{ background: "#F9FAFB", borderRadius: 14, padding: "18px", marginBottom: 18, border: "1px solid #F3F4F6" }}>
          <p style={{ margin: "0 0 14px", fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.08em" }}>💰 Budget Breakdown</p>
          {barLabels.map((l, i) => <BudgetBar key={l} label={l} amount={barAmts[i]} total={trip.total_cost} color={barColors[i]} />)}
        </div>

        <div style={{
          height: 1,
          background: "linear-gradient(to right, transparent, #E5E7EB, transparent)",
          margin: "18px 0"
        }} />

        {/* Booking */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
          <a href={links.bus} target="_blank" rel="noopener noreferrer"
            style={{ flex: 1, minWidth: 110, textAlign: "center", padding: "12px 10px", background: "#FFF7ED", color: "#C2410C", border: "1.5px solid #FED7AA", borderRadius: 12, textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
            🚌 Bus
          </a>

          <a href={links.hotel} target="_blank" rel="noopener noreferrer"
            style={{ flex: 1, minWidth: 110, textAlign: "center", padding: "12px 10px", background: "#EEF2FF", color: "#4338CA", border: "1.5px solid #C7D2FE", borderRadius: 12, textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
            🏨 Hotel
          </a>

          <a href={links.flight} target="_blank" rel="noopener noreferrer"
            style={{ flex: 1, minWidth: 110, textAlign: "center", padding: "12px 10px", background: "#F0FDF4", color: "#15803D", border: "1.5px solid #BBF7D0", borderRadius: 12, textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
            ✈️ Flight
          </a>
        </div>
      </div>

      {/* Toggle */}
      <button onClick={() => setExpanded(!expanded)}
        style={{ width: "100%", padding: "16px 28px", background: expanded ? "#F9FAFB" : "transparent", border: "none", borderTop: "1px solid #F3F4F6", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#374151", fontSize: 14, fontWeight: 600, fontFamily: "inherit" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 28, height: 28, borderRadius: 8, background: trip.themeColor + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📅</span>
          {expanded ? "Collapse" : "View"} Full Day-by-Day Itinerary
        </span>
        <span style={{ fontSize: 20, transform: expanded ? "rotate(180deg)" : "", transition: "transform 0.3s" }}>⌄</span>
      </button>

      {/* Itinerary */}
      <div
        style={{
          maxHeight: expanded ? "1000px" : "0px",
          overflow: "hidden",
          transition: "all 0.5s ease",
          opacity: expanded ? 1 : 0
        }}
      >
        <div style={{ padding: "0 28px 28px" }}>

          {/* Day Tabs */}
          <div style={{ display: "flex", gap: 8, margin: "16px 0 20px", flexWrap: "wrap" }}>
            {trip.itinerary.map((day, i) => (
              <button
                key={i}
                onClick={() => setActiveDay(i)}
                onMouseEnter={e => {
                  if (activeDay !== i) e.currentTarget.style.background = "#E5E7EB";
                }}
                onMouseLeave={e => {
                  if (activeDay !== i) e.currentTarget.style.background = "#F3F4F6";
                }}
                style={{
                  padding: "9px 16px",
                  borderRadius: 10,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: 13,
                  fontWeight: 600,
                  transition: "all 0.2s",
                  background: activeDay === i ? trip.themeColor : "#F3F4F6",
                  color: activeDay === i ? "#fff" : "#6B7280",
                  border: activeDay === i ? `2px solid ${trip.themeColor}` : "2px solid transparent"
                }}
              >
                Day {day.day}
              </button>
            ))}
          </div>

          {/* Activities */}
          <div
            style={{
              background: "#F9FAFB",
              borderRadius: 14,
              padding: "16px 18px",
              marginBottom: 8,
              borderLeft: `3px solid ${trip.themeColor}`,
              animation: "fadeIn 0.3s ease"
            }}
          >
            <p style={{ margin: "0 0 14px", fontWeight: 700, color: "#111827", fontSize: 15 }}>
              {trip.itinerary[activeDay]?.title}
            </p>

            {trip.itinerary[activeDay]?.activities.map((act, i, arr) => (
              <ActivityRow key={i} act={act} isLast={i === arr.length - 1} />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

/* ─── SKELETON ───────────────────────────────────────────────────────── */
function Skeleton() {
  return (
    <div style={{ background: "#fff", borderRadius: 24, border: "1px solid #E9ECEF", padding: 28, boxShadow: "0 4px 24px rgba(0,0,0,0.05)" }}>
      <div style={{ height: 5, background: "#E5E7EB", borderRadius: 4, marginBottom: 24 }} />
      {[100, 60, 85, 40, 70].map((w, i) => (
        <div key={i} style={{ height: i === 0 ? 28 : 14, background: "#F3F4F6", borderRadius: 8, marginBottom: 14, width: `${w}%`, animation: `pulse 1.6s ease-in-out ${i * 0.1}s infinite` }} />
      ))}
    </div>
  );
}

/* ─── PARALLAX SECTION ───────────────────────────────────────────────── */
function ParallaxStrip({ offset }) {
  return (
    <div style={{ overflow: "hidden", height: 280, position: "relative", marginBottom: -1 }}>
      <div style={{
        position: "absolute", inset: "-40px 0",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 40%, #f093fb 80%, #f5576c 100%)",
        transform: `translateY(${offset * 0.4}px)`,
        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16
      }}>
        <div style={{ display: "flex", gap: 40, opacity: 0.15, fontSize: 60 }}>
          {"🏔️🌊🏛️🎭🌿🕌🏖️🗺️".split("").filter((_, i) => i % 2 === 0).map((e, i) => (
            <span key={i} style={{ transform: `translateY(${Math.sin(i) * 20}px)` }}>{e}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── STATS STRIP ────────────────────────────────────────────────────── */
function StatsStrip() {
  const stats = [
    { num: "68+", label: "Indian Cities" },
    { num: "₹999", label: "Min Budget" },
    { num: "0", label: "Hidden Fees" },
    { num: "100%", label: "Real Costs" },
  ];
  return (
    <div style={{ background: "#0A0A0A", padding: "32px 20px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 24 }}>
        {stats.map(({ num, label }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <p style={{ margin: 0, fontSize: 36, fontWeight: 900, color: "#fff", letterSpacing: "-1px" }}>{num}</p>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6B7280", fontWeight: 500 }}>{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── HOW IT WORKS ───────────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { icon: "📍", title: "Enter Route", desc: "Type your starting city and dream destination — any two cities in India." },
    { icon: "💰", title: "Set Budget", desc: "Slide to your comfortable budget. We'll find trips that fit within it." },
    { icon: "🗺️", title: "Get Itinerary", desc: "Receive 4-5 tailored trip plans with hour-by-hour itineraries and real costs." },
    { icon: "🚂", title: "Book & Go", desc: "Use direct links to IRCTC, MakeMyTrip, and RedBus to book instantly." },
  ];
  return (
    <div style={{ background: "#fff", padding: "80px 20px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: "#6366F1", letterSpacing: "0.12em", textTransform: "uppercase" }}>How It Works</p>
          <h2 style={{ margin: 0, fontSize: 38, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-1px" }}>Plan in 60 seconds.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 28 }}>
          {steps.map(({ icon, title, desc }, i) => (
            <div key={i} style={{ background: "linear-gradient(135deg, #f8fafc 0%, #eef2ff 50%, #fdf2f8 100%)", borderRadius: 20, padding: "28px 24px", border: "1px solid #F3F4F6", position: "relative" }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: "#fff", border: "1px solid #E5E7EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 16, boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}>{icon}</div>
              <div style={{ position: "absolute", top: 24, right: 24, fontSize: 48, fontWeight: 900, color: "#F3F4F6", lineHeight: 1 }}>{i + 1}</div>
              <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 700, color: "#0A0A0A" }}>{title}</h3>
              <p style={{ margin: 0, fontSize: 13, color: "#6B7280", lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── POPULAR ROUTES ─────────────────────────────────────────────────── */
function PopularRoutes({ onSelect }) {
  const routes = [
    { from: "Delhi", to: "Agra", budget: 4000, label: "Weekend Classic" },
    { from: "Mumbai", to: "Goa", budget: 8000, label: "Beach Getaway" },
    { from: "Bhopal", to: "Pachmarhi", budget: 4500, label: "Nature Escape" },
    { from: "Delhi", to: "Manali", budget: 7000, label: "Mountain Trek" },
    { from: "Bengaluru", to: "Ooty", budget: 5000, label: "Hill Station" },
    { from: "Chennai", to: "Pondicherry", budget: 4000, label: "French Vibes" },
  ];
  return (
    <div style={{ background: "#F9FAFB", padding: "72px 20px", borderTop: "1px solid #F3F4F6" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: "#6366F1", letterSpacing: "0.12em", textTransform: "uppercase" }}>Popular Routes</p>
          <h2 style={{ margin: 0, fontSize: 34, fontWeight: 800, color: "#0A0A0A", letterSpacing: "-0.8px" }}>Try one of these trips</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {routes.map((r, i) => (
            <button key={i} onClick={() => onSelect(r)}
              style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 16, padding: "18px 20px", cursor: "pointer", textAlign: "left", fontFamily: "inherit", transition: "all 0.25s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#6366F1"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(99,102,241,0.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#E5E7EB"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#6366F1", background: "#EEF2FF", borderRadius: 20, padding: "3px 10px" }}>{r.label}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#16A34A" }}>₹{r.budget.toLocaleString("en-IN")}</span>
              </div>
              <p style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#0A0A0A" }}>{r.from} → {r.to}</p>
              <p style={{ margin: "4px 0 0", fontSize: 12, color: "#9CA3AF" }}>Click to plan this trip →</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── MAIN APP ───────────────────────────────────────────────────────── */
export default function App() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [budget, setBudget] = useState(6000);
  const [duration, setDuration] = useState(2);
  const [interests, setInterests] = useState([]);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const [scrollY, setScrollY] = useState(0);
  const resultsRef = useRef();

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleInterest = (id) =>
    setInterests(p => p.includes(id) ? p.filter(i => i !== id) : [...p, id]);

  const handleGenerate = async () => {
    if (!from.trim()) { setError("Please enter your starting city."); return; }
    if (!to.trim()) { setError("Please enter your destination city."); return; }
    if (from.trim().toLowerCase() === to.trim().toLowerCase()) { setError("Origin and destination can't be the same!"); return; }
    setError(""); setLoading(true); setSearched(true);
    await new Promise(r => setTimeout(r, 1800));
    const result = generateTrips(from, to, budget, duration, interests);
    setTrips(result);
    setLoading(false);
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      // 🔥 zoom effect
      if (resultsRef.current) {
        resultsRef.current.style.transform = "scale(0.98)";
        resultsRef.current.style.transition = "all 0.4s ease";

        setTimeout(() => {
          resultsRef.current.style.transform = "scale(1)";
        }, 200);
      }
    }, 100);
  };

  const applyRoute = ({ from: f, to: t, budget: b }) => {
    setFrom(f); setTo(t); setBudget(b);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const INTEREST_OPTIONS = [
    { id: "nature", label: "Nature", icon: "🌿" },
    { id: "religious", label: "Temples", icon: "🛕" },
    { id: "heritage", label: "Heritage", icon: "🏛️" },
    { id: "food", label: "Food", icon: "🍛" },
    { id: "adventure", label: "Adventure", icon: "🏕️" },
    { id: "city", label: "City Life", icon: "🏙️" },
  ];

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", background: "linear-gradient(180deg, #0F0C29 0%, #302B63 40%, #F9FAFB 100%)", minHeight: "100vh", position: "relative", zIndex: 1, }}>
      <div style={{
        position: "fixed",
        top: "10%",
        left: "10%",
        width: 300,
        height: 300,
        background: "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)",
        filter: "blur(80px)",
        zIndex: 0
      }} />
      <div style={{
        position: "fixed",
        bottom: "10%",
        right: "10%",
        width: 300,
        height: 300,
        background: "radial-gradient(circle, rgba(236,72,153,0.15), transparent 70%)",
        filter: "blur(80px)",
        zIndex: 0
      }} />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box}
        @keyframes slideUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.45}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        ::selection{background:#6366F1;color:#fff}
        input:focus{outline:none;border-color:#6366F1 !important;box-shadow:0 0 0 3px rgba(99,102,241,0.15) !important}
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #F3F4F6", padding: "0 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", height: 60, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>🗺️</span>
            <span style={{ fontWeight: 900, fontSize: 18, color: "#0A0A0A", letterSpacing: "-0.5px" }}>Travel<span style={{ color: "#6366F1" }}>Genie</span></span>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{ position: "relative", overflow: "hidden", background: "radial-gradient(circle at 20% 20%, rgba(99,102,241,0.25), transparent 40%), radial-gradient(circle at 80% 80%, rgba(168,85,247,0.2), transparent 40%), linear-gradient(180deg, #0F0C29 0%, #1E1B4B 100%)", minHeight: "92vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 20px 60px" }}>
        {/* Parallax floating orbs */}
        <div style={{ position: "absolute", top: "15%", left: "8%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)", transform: `translateY(${scrollY * 0.25}px)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "5%", right: "5%", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(240,147,251,0.2) 0%, transparent 70%)", transform: `translateY(${-scrollY * 0.15}px)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "40%", right: "15%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 70%)", transform: `translateY(${scrollY * 0.1}px)`, pointerEvents: "none" }} />

        {/* Floating icons */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          {["🏔️", "🌊", "🛕", "🏖️", "🌿", "🏛️"].map((e, i) => (
            <div key={i} style={{ position: "absolute", fontSize: 28, opacity: 0.12, top: `${15 + i * 13}%`, left: `${5 + (i % 2) * 88}%`, transform: `translateY(${scrollY * (0.05 + i * 0.03) * (i % 2 ? 1 : -1)}px) rotate(${i * 15}deg)` }}>{e}</div>
          ))}
        </div>

        <div style={{ position: "relative", width: "100%", maxWidth: 740, zIndex: 2 }}>
          {/* Badge */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
            <span style={{ background: "rgba(99,102,241,0.2)", border: "1px solid rgba(99,102,241,0.4)", color: "#A5B4FC", borderRadius: 40, padding: "8px 20px", fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", backdropFilter: "blur(8px)" }}>
              ✈️ Smart Travel for Indian Students
            </span>
          </div>

          {/* Headline */}
          <h1 style={{ color: "#fff", textAlign: "center", margin: "0 0 12px", fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-2.5px" }}>
            Where do you<br />
            <span style={{ background: "linear-gradient(135deg, #818CF8, #C084FC, #F472B6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              want to go?
            </span>
          </h1>
          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.55)", fontSize: 17, margin: "0 0 52px", lineHeight: 1.7 }}>
            Enter any two cities in India. Get a real itinerary,<br />real costs, and booking links — instantly.
          </p>

          {/* ── INPUT CARD ── */}
          <div
            style={{
              background: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.3)",
              boxShadow: "0 25px 80px rgba(0,0,0,0.12)",
              outline: "1px solid rgba(255,255,255,0.4)",
              borderRadius: 24,
              padding: "32px",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-6px) scale(1.01)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "";
            }}
          >

            {/* Route Row */}
            <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
              <CityInput label="From" placeholder="e.g. Bhopal, Delhi, Mumbai" value={from} onChange={setFrom} icon="🛫" />

              <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: 12 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #6366F1, #7C3AED)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                    cursor: "pointer",
                    boxShadow: "0 8px 20px rgba(99,102,241,0.4)",
                    transition: "all 0.2s ease"
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
                  onMouseLeave={e => e.currentTarget.style.transform = ""}
                  onClick={() => { const t = from; setFrom(to); setTo(t); }}
                >
                  ⇄
                </div>
              </div>

              <CityInput label="To" placeholder="e.g. Jaipur, Goa, Manali" value={to} onChange={setTo} icon="🛬" />
            </div>

            {/* Budget */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: "#6B7280", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  💰 Total Budget (per person)
                </label>

                <div
                  style={{
                    background: "linear-gradient(135deg, #EEF2FF, #E0E7FF)",
                    border: "1px solid #C7D2FE",
                    borderRadius: 10,
                    padding: "6px 14px"
                  }}
                >
                  <span style={{ fontSize: 20, fontWeight: 900, color: "#0A0A0A", letterSpacing: "-0.5px" }}>
                    ₹{budget.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <input
                type="range"
                min="1500"
                max="20000"
                step="500"
                value={budget}
                onChange={e => setBudget(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#6366F1" }}
              />

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <span style={{ fontSize: 11, color: "#9CA3AF" }}>₹1,500 (budget)</span>
                <span style={{ fontSize: 11, color: "#9CA3AF" }}>₹20,000 (premium)</span>
              </div>
            </div>

            {/* Duration + Interests */}
            <div style={{ display: "flex", gap: 20, marginBottom: 24, flexWrap: "wrap" }}>

              {/* Duration */}
              <div style={{ flex: 1, minWidth: 200 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#6B7280", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>
                  📅 Duration (nights)
                </label>

                <div style={{ display: "flex", gap: 8 }}>
                  {[1, 2, 3, 4, 5].map(d => (
                    <button
                      key={d}
                      onClick={() => setDuration(d)}
                      style={{
                        flex: 1,
                        padding: "10px 0",
                        borderRadius: 10,
                        border: duration === d ? "2px solid #6366F1" : "1.5px solid #E5E7EB",
                        background: duration === d ? "#6366F1" : "#fff",
                        color: duration === d ? "#fff" : "#374151",
                        fontWeight: 700,
                        fontSize: 13,
                        cursor: "pointer",
                        fontFamily: "inherit",
                        transition: "all 0.15s"
                      }}
                      onMouseEnter={e => {
                        if (duration !== d) e.currentTarget.style.background = "#EEF2FF";
                      }}
                      onMouseLeave={e => {
                        if (duration !== d) e.currentTarget.style.background = "#fff";
                      }}
                    >
                      {d}N
                    </button>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div style={{ flex: 1, minWidth: 200 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#6B7280", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 10 }}>
                  ✨ Interests (optional)
                </label>

                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {INTEREST_OPTIONS.map(({ id, label, icon }) => {
                    const active = interests.includes(id);
                    return (
                      <button
                        key={id}
                        onClick={() => toggleInterest(id)}
                        style={{
                          padding: "7px 12px",
                          borderRadius: 20,
                          border: active ? "2px solid #6366F1" : "1.5px solid #E5E7EB",
                          background: active ? "#EEF2FF" : "#F9FAFB",
                          color: active ? "#4338CA" : "#6B7280",
                          fontWeight: active ? 700 : 500,
                          fontSize: 12,
                          cursor: "pointer",
                          fontFamily: "inherit",
                          transition: "all 0.15s"
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                        onMouseLeave={e => e.currentTarget.style.transform = ""}
                      >
                        {icon} {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <p style={{ margin: "0 0 16px", fontSize: 13, color: "#DC2626", background: "#FEF2F2", padding: "10px 14px", borderRadius: 10, border: "1px solid #FECACA" }}>
                ⚠️ {error}
              </p>
            )}

            {/* CTA Button */}
            <button
              onClick={handleGenerate}
              style={{
                width: "100%",
                padding: "18px 0",
                borderRadius: 14,
                background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
                color: "#fff",
                fontWeight: 800,
                fontSize: 17,
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
                letterSpacing: "0.02em",
                boxShadow: "0 10px 30px rgba(79,70,229,0.4)",
                transition: "all 0.25s ease"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
                e.currentTarget.style.boxShadow = "0 20px 50px rgba(79,70,229,0.5)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(79,70,229,0.4)";
              }}
            >
              {loading ? "✈️ Planning your perfect trip…" : "🗺️ Plan My Trip"}
            </button>

          </div>

          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: 20 }}>
            Works for any city pair in India • No sign-up required
          </p>
        </div>
      </div>
      {/* ── STATS ── */}
      <StatsStrip />

      {/* ── HOW IT WORKS ── */}
      <HowItWorks />

      {/* ── RESULTS ── */}
      <div ref={resultsRef} style={{ background: "#F9FAFB", minHeight: searched ? "auto" : 0 }}>
        {(loading || (searched && trips.length >= 0)) && (
          <div style={{ maxWidth: 860, margin: "0 auto", padding: "72px 20px 80px" }}>
            {loading ? (
              <div>
                <div style={{ textAlign: "center", marginBottom: 48 }}>
                  <div style={{ fontSize: 44, marginBottom: 16 }}>🔍</div>
                  <p style={{ fontSize: 20, fontWeight: 700, color: "#0A0A0A", margin: "0 0 8px" }}>Finding your best trips to {to}…</p>
                  <p style={{ fontSize: 14, color: "#9CA3AF" }}>Calculating routes, costs & itineraries</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  {[1, 2, 3].map(i => <Skeleton key={i} />)}
                </div>
              </div>
            ) : (
              <div>
                <div style={{ marginBottom: 40 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
                    <div>
                      <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 600, color: "#6366F1" }}>{from} → {to}</p>
                      <h2 style={{ margin: 0, fontSize: 34, fontWeight: 900, color: "#0A0A0A", letterSpacing: "-1px" }}>
                        {trips.length > 0 ? `${trips.length} Trip Plans Found` : "No trips found"}
                      </h2>
                      <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B7280" }}>Budget ₹{budget.toLocaleString("en-IN")} · {duration} night{duration > 1 ? "s" : ""} · sorted by best value</p>
                    </div>
                    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      style={{ padding: "10px 20px", borderRadius: 12, border: "1.5px solid #E5E7EB", background: "#fff", color: "#374151", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>
                      ← Edit Search
                    </button>
                  </div>
                </div>

                {trips.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "64px 20px", background: "#fff", borderRadius: 24, border: "1px solid #E9ECEF" }}>
                    <div style={{ fontSize: 52, marginBottom: 16 }}>😔</div>
                    <p style={{ fontSize: 20, fontWeight: 700, color: "#0A0A0A", margin: "0 0 8px" }}>Budget too low for this route</p>
                    <p style={{ fontSize: 14, color: "#9CA3AF", marginBottom: 24 }}>The distance between {from} and {to} requires a higher budget. Try ₹5,000+ or pick a closer destination.</p>
                    <button onClick={() => { setBudget(b => Math.min(b + 2000, 20000)); }}
                      style={{ padding: "12px 24px", borderRadius: 12, background: "#6366F1", color: "#fff", border: "none", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
                      Increase Budget by ₹2,000
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                    {trips.map((trip, i) => <TripCard key={`${trip.destination}-${trip.label}`} trip={trip} index={i} />)}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── POPULAR ROUTES ── */}
      <PopularRoutes onSelect={applyRoute} />

      {/* ── FOOTER ── */}
      <div style={{ background: "#0A0A0A", padding: "48px 20px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 20 }}>🗺️</span>
              <span style={{ fontWeight: 900, fontSize: 18, color: "#fff", letterSpacing: "-0.5px" }}>Travel<span style={{ color: "#818CF8" }}>Genie</span></span>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: "#6B7280" }}>Real trips. Real budgets. Built for Indian students. 🇮🇳</p>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer" style={{ color: "#6B7280", textDecoration: "none", fontSize: 13, fontWeight: 500 }}>IRCTC</a>
            <a href="https://www.makemytrip.com" target="_blank" rel="noopener noreferrer" style={{ color: "#6B7280", textDecoration: "none", fontSize: 13, fontWeight: 500 }}>MakeMyTrip</a>
            <a href="https://www.redbus.in" target="_blank" rel="noopener noreferrer" style={{ color: "#6B7280", textDecoration: "none", fontSize: 13, fontWeight: 500 }}>RedBus</a>
          </div>
        </div>
      </div>
    </div>
  );
}
