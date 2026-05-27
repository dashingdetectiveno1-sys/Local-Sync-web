import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Store, 
  Users, 
  Mic, 
  Volume2, 
  Sparkles, 
  CreditCard, 
  MapPin, 
  Clock, 
  Tag, 
  Smartphone, 
  Search, 
  BookOpen, 
  Bell, 
  Share2, 
  CheckCircle2, 
  TrendingUp, 
  ChevronRight, 
  Check, 
  QrCode, 
  ShoppingBag, 
  AlertCircle,
  HelpCircle,
  Calendar,
  Gift,
  ArrowRight,
  ShieldCheck,
  User,
  Plus,
  Minus
} from 'lucide-react';

// Store Data Structures
interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

interface StoreItem {
  id: string;
  name: string;
  distance: string;
  rating: number;
  openTime: string;
  closeTime: string;
  discount: number;
  coordinates: { x: number; y: number };
  items: Product[];
}

interface EventItem {
  id: string;
  title: string;
  storeName: string;
  date: string;
  time: string;
  description: string;
  discountCode: string;
  discountAmount: number;
}

interface KhataRecord {
  id: string;
  familyName: string;
  phone: string;
  lastActive: string;
  dueAmount: number;
  limit: number;
  paymentHistory: { date: string; amount: number; type: 'credit' | 'payment' }[];
}

// Initial Simulated Neighborhood Data
const initialStores: StoreItem[] = [
  {
    id: 'store-1',
    name: 'Sharma General Store',
    distance: '350m away',
    rating: 4.8,
    openTime: '07:00 AM',
    closeTime: '10:00 PM',
    discount: 10,
    coordinates: { x: 35, y: 38 },
    items: [
      { id: '101', name: 'Parle-G Gold Biscuit (800g)', price: 10, stock: 45, category: 'Biscuits' },
      { id: '102', name: 'Britannia Marie Gold Pack', price: 30, stock: 24, category: 'Biscuits' },
      { id: '103', name: 'Maggi 2-Minute Noodles pack', price: 14, stock: 120, category: 'Instant Foods' },
      { id: '104', name: 'Tata Salt Iodized 1kg', price: 28, stock: 35, category: 'Staples' },
      { id: '105', name: 'Surf Excel Easy Wash 1kg', price: 140, stock: 18, category: 'Household' },
    ]
  },
  {
    id: 'store-2',
    name: 'Ramesh Kirana & Provisions',
    distance: '720m away',
    rating: 4.6,
    openTime: '08:00 AM',
    closeTime: '09:30 PM',
    discount: 5,
    coordinates: { x: 68, y: 25 },
    items: [
      { id: '201', name: 'Aashirvaad Shudh Chakki Atta 5kg', price: 260, stock: 15, category: 'Staples' },
      { id: '202', name: 'Amul Butter 500g', price: 275, stock: 8, category: 'Dairy' },
      { id: '203', name: 'Fortune Soyabean Oil 1L', price: 165, stock: 22, category: 'Staples' },
      { id: '204', name: 'Catch Turmeric Powder 100g', price: 32, stock: 50, category: 'Spices' },
    ]
  },
  {
    id: 'store-3',
    name: 'Gupta Dairy & Sweets',
    distance: '480m away',
    rating: 4.9,
    openTime: '06:00 AM',
    closeTime: '09:00 PM',
    discount: 15,
    coordinates: { x: 42, y: 72 },
    items: [
      { id: '301', name: 'Pasteurized Milk Packet 500ml', price: 33, stock: 200, category: 'Dairy' },
      { id: '302', name: 'Fresh Paneer Block 200g', price: 90, stock: 38, category: 'Dairy' },
      { id: '303', name: 'Amul Masti Spiced Buttermilk 200ml', price: 15, stock: 80, category: 'Dairy' },
      { id: '304', name: 'Mother Dairy Fresh Curd 400g', price: 40, stock: 45, category: 'Dairy' },
    ]
  },
  {
    id: 'store-4',
    name: 'Verma Supermarket',
    distance: '1.2km away',
    rating: 4.5,
    openTime: '09:00 AM',
    closeTime: '11:00 PM',
    coordinates: { x: 82, y: 78 },
    discount: 12,
    items: [
      { id: '401', name: 'Rozana Basmati Rice 5kg', price: 420, stock: 12, category: 'Staples' },
      { id: '402', name: 'Saffola Gold Blended Oil 2L', price: 380, stock: 16, category: 'Staples' },
      { id: '403', name: 'Tata Tea Premium Tea Leaves 1kg', price: 320, stock: 20, category: 'Beverages' },
      { id: '404', name: 'Madhur Sugar Pure Sulfurless 1kg', price: 54, stock: 65, category: 'Staples' },
    ]
  }
];

const initialEvents: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Sunday Fresh Produce Bazaar',
    storeName: 'Sharma General Store',
    date: 'Upcoming Sunday',
    time: '7:00 AM - 12:00 PM',
    description: 'Fresh organic greens directly sourced from adjacent district farms arriving early morning. Flat 15% discount for first 50 local families.',
    discountCode: 'SUNDAYFRESH',
    discountAmount: 15
  },
  {
    id: 'evt-2',
    title: 'Monsoon Dairy Carnival',
    storeName: 'Gupta Dairy & Sweets',
    date: 'May 28 - May 30',
    time: 'All Day',
    description: 'Get extra loyalty points on fresh curd, paneer, and local butter packs. Free sweets sample for kids with purchase of ₹300+!',
    discountCode: 'MILKMAN10',
    discountAmount: 10
  }
];

const initialKhata: KhataRecord[] = [
  {
    id: 'khata-1',
    familyName: 'Mishra Family',
    phone: '+91 98452 11092',
    lastActive: '2 hours ago',
    dueAmount: 1850,
    limit: 5000,
    paymentHistory: [
      { date: '2026-05-20', amount: 450, type: 'credit' },
      { date: '2026-05-24', amount: 1400, type: 'credit' },
      { date: '2026-05-25', amount: 1000, type: 'payment' }
    ]
  },
  {
    id: 'khata-2',
    familyName: 'Sharma Family (Neighbour #4)',
    phone: '+91 91204 88392',
    lastActive: 'Yesterday',
    dueAmount: 840,
    limit: 3000,
    paymentHistory: [
      { date: '2026-05-18', amount: 1200, type: 'credit' },
      { date: '2026-05-22', amount: 800, type: 'payment' },
      { date: '2026-05-26', amount: 440, type: 'credit' }
    ]
  },
  {
    id: 'khata-3',
    familyName: 'Joshi Household',
    phone: '+91 88710 44321',
    lastActive: '3 days ago',
    dueAmount: 0,
    limit: 6000,
    paymentHistory: [
      { date: '2026-05-12', amount: 3100, type: 'credit' },
      { date: '2026-05-15', amount: 3100, type: 'payment' }
    ]
  }
];

// ============================================================================
// REAL-TIME AI COPILOT SMART WIDGET
// ============================================================================
interface AICopilotWidgetProps {
  role: 'shopkeeper' | 'family';
  stores: StoreItem[];
  flashSales: any[];
  khataRecords: any[];
  onAddToast: (text: string, type: 'success' | 'alert' | 'info') => void;
  onApplyPresetFlash?: (productId: string, discountPercent: number) => void;
}

function AICopilotWidget({ 
  role, 
  stores, 
  flashSales, 
  khataRecords, 
  onAddToast,
  onApplyPresetFlash
}: AICopilotWidgetProps) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ sender: 'user' | 'assistant'; text: string; time: string; timestamp: number }[]>([
    {
      sender: 'assistant',
      text: role === 'shopkeeper' 
        ? "Pranam! I am your LocalSync AI Sandbox Assistant. I can analyze inventory margins, optimize discount rules, or draft gentle, respectful Khata debt reminders in regional dialects. How can I grow your shop takeaways today?"
        : "Welcome, neighbor! I am your Smart Family Grocery Assistant. I can recommend high-saving recipes based on actual local shop stock, calculate your outstanding ledger limits, or search nearby deals. Try asking me anything!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const presets = role === 'shopkeeper' ? [
    { label: "💡 Pricing & Margin Optimizer", text: "Analyze local margins and suggest discount promotion rules and optimizations" },
    { label: "📞 Polite Cultural Khata Reminder Draft", text: "Draft a culturally soft, respectful settlement reminder for a credit account" },
    { label: "📦 Low Stock Alerts Report", text: "Which items are currently running low in stock and need voice replenishment?" }
  ] : [
    { label: "🍲 Plan Recipe From Active Stock", text: "Suggest a cost-effective recipe using ingredients strictly stocked nearby" },
    { label: "🪙 Best Loyalty Discounts near me", text: "Which nearby store has active flat savings to maximize points right now?" },
    { label: "⚡ Sweetest active Flash Sales", text: "Recommend best countdown flash deals running in the neighborhood" }
  ];

  const handleAsk = (customText?: string) => {
    const question = customText || query;
    if (!question.trim()) return;

    const userMsg = {
      sender: 'user' as const,
      text: question,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMsg]);
    if (!customText) setQuery('');

    setIsTyping(true);

    setTimeout(() => {
      let replyText = '';
      const normalized = question.toLowerCase();

      if (role === 'shopkeeper') {
        if (normalized.includes('margin') || normalized.includes('optimize') || normalized.includes('price')) {
          replyText = `📊 **Localized Margin Audit Outcome:**\n\n1. **Khurana provisions** lists *Tata Salt* at ₹28.\n2. Your current cost on shelf is ₹28, yielding a thin 0% direct margin.\n\n**Recommendation:** Set high-margin cross-promotions. Flash discount excess Parle-G Biscuit stocks by **20%** to generate immediate footfall, helping convert visitors to high-margin pantry purchases!`;
        } else if (normalized.includes('khata') || normalized.includes('reminder') || normalized.includes('polite')) {
          const joshi = khataRecords.find(k => k.familyName.toLowerCase().includes('joshi')) || khataRecords[0];
          const due = joshi ? joshi.dueAmount : 240;
          const family = joshi ? joshi.familyName : "Joshi Household";
          replyText = `✍️ **Culturally Polite Reminder Draft generated:**\n\n*"Namaste! Hope you and your family are doing wonderful. Just a gentle, respectful update from our shop ledger. A balance of ₹${due} remains outstanding on your family card at our store. Settle seamlessly at your convenience via instant UPI: qr.local/pay. Thank you for your continued trust!"*\n\n*(Click Nudge Reminder to simulate sending this via SMS/WhatsApp alerts!)*`;
        } else if (normalized.includes('low') || normalized.includes('stock') || normalized.includes('alert')) {
          replyText = `🚨 **Real-Time Database Stock alert:**\n\n- **Tata Salt:** 5 units remaining (Critical tier).\n- **Maggi Noodles:** 8 units remaining (Reorder recommended).\n\n*Voice Strategy: Say "Stock 50 packs of noodles" or "Restock 30 bags of salt" into your conversational stocking mic!*`;
        } else {
          replyText = `I ran an automated query against your active merchant ledger. Your neighborhood footfall is up 14% today! Use the **3-Second Flash Sale creator** on your left to offer a 10%-20% off promotion on excess perishables.`;
        }
      } else {
        if (normalized.includes('recipe') || normalized.includes('plan') || normalized.includes('stock') || normalized.includes('cook')) {
          replyText = `🍳 **Smart Neighborhood Stock Recipe Explorer:**\n\nSearching actual items in stock at nearby **Sharma provisions**:\n- *Bread:* ₹45 (30 packets live)\n- *Tata Salt:* ₹28\n- *Paneer:* ₹120\n\n**Delicious Meal Idea:** *Crispy Paneer sandwich with toasted bread!*\n- **Total ingredients bundle:** ₹193.\n- **Loyalty Cash Return:** ₹19 LocalSync coins added immediately.\n\nType "Add sandwich to basket" or click items in Sharma's catalog below to stack your grocery order!`;
        } else if (normalized.includes('loyalty') || normalized.includes('discount') || normalized.includes('best')) {
          replyText = `🪙 **Neighborhood Saving Insights:**\n\n- **Sharma General Store** has a flat **10% premium discount** active right now.\n- **Khurana provisions** is running **20% flat savings** on local loyalty registration cardholders!\n\n**Best shopping pathway:** Checkout your dairy products at Khurana provisions to maximize coins!`;
        } else if (normalized.includes('flash') || normalized.includes('active') || normalized.includes('sweetest')) {
          if (flashSales && flashSales.length > 0) {
            const sale = flashSales[0];
            replyText = `⚡ **ALERT: Active Flash Sale Live!**\n\n- **Item:** ${sale.productName}\n- **Discount:** ${sale.discountPercent}% OFF (Pay only ₹${sale.promoPrice}!)\n- **Active Store:** ${sale.storeId === 'store-1' ? 'Sharma General Store' : 'Khurana provisions'}\n- **Time Remaining:** Check the count-down in the live catalog!\n\nPurchase directly from the map selection to save instantly!`;
          } else {
            replyText = `No dynamic flash timers are live this second. However, you can toggle them from the Shopkeeper emulator, or select catalog items below to browse standard 10%-20% member savings!`;
          }
        } else {
          replyText = `Welcome! I am ready to compute your minimum price basket across Sharma's and Khurana's shelves. Ask about quick recipes or click presets below!`;
        }
      }

      setMessages(prev => [...prev, {
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        timestamp: Date.now()
      }]);
      setIsTyping(false);
      onAddToast("Ecosystem Co-pilot parsed request successfully", "success");
    }, 1100);
  };

  return (
    <div className="bg-[#0F172A] text-slate-100 border border-slate-800 rounded-3xl p-5 space-y-4 smooth-shadow relative overflow-hidden font-sans">
      {/* Background radial overlays */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header marquee line */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 relative z-10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4.5 h-4.5 text-[#10B981] animate-pulse" />
          <h3 className="text-xs font-black uppercase tracking-wider text-white">
            Smart Ecosystem AI Co-pilot
          </h3>
        </div>
        <span className="text-[8px] bg-emerald-500/10 text-emerald-400 font-mono font-black border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase tracking-widest">
          Active
        </span>
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed relative z-10">
        Live vernacular analytics powered by local-knowledge embeddings. Safe Offline Sandbox.
      </p>

      {/* Message window */}
      <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-900 space-y-3.5 max-h-56 overflow-y-auto relative z-10 scrollbar-thin">
        {messages.map((m, idx) => (
          <div key={idx} className={`space-y-1 ${m.sender === 'user' ? 'text-right' : 'text-left'}`}>
            <div className={`inline-block p-3.5 rounded-2xl text-[11px] leading-relaxed max-w-[85%] whitespace-pre-line ${
              m.sender === 'user' 
                ? 'bg-[#10B981] text-slate-950 font-bold rounded-tr-none' 
                : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
            }`}>
              {m.text}
            </div>
            <div className="text-[8px] text-slate-500 px-1 font-mono">
              {m.sender === 'user' ? 'You' : 'Ecosystem Copilot'} • {m.time}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="text-left space-y-1">
            <div className="inline-block px-4 py-2 bg-slate-900/40 border border-slate-850 rounded-2xl rounded-tl-none text-[10px] text-slate-400 font-mono tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-bounce [animation-delay:0.4s]" />
              Aligning ledger maps...
            </div>
          </div>
        )}
      </div>

      {/* Preset helpers */}
      <div className="space-y-1.5 pt-1 relative z-10">
        <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider block">Ask Instant Suggestion:</span>
        <div className="flex flex-col gap-1.5">
          {presets.map((p, idx) => (
            <button 
              key={idx}
              onClick={() => handleAsk(p.text)}
              className="text-left text-[10px] bg-slate-900 hover:bg-[#10B981] hover:text-slate-950 text-slate-300 p-2.5 rounded-xl border border-slate-800 transition-all font-bold cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="flex gap-2 relative z-10 pt-1">
        <input 
          type="text"
          placeholder="Ask free-form query..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleAsk(); }}
          className="flex-1 bg-slate-950 border border-slate-850 text-slate-205 text-[11px] font-bold px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-[#10B981]"
        />
        <button 
          onClick={() => handleAsk()}
          className="bg-[#10B981] hover:bg-emerald-600 text-slate-950 font-black text-[10px] uppercase font-bold tracking-widest px-4 py-2.5 rounded-xl transition cursor-pointer"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default function App() {
  // Navigation / Tabs
  const [activeTab, setActiveTab] = useState<'landing' | 'shopkeeper' | 'family'>('landing');
  const [searchQuery, setSearchQuery] = useState('');

  // Sandbox State Machines
  const [stores, setStores] = useState<StoreItem[]>(initialStores);
  const [events, setEvents] = useState<EventItem[]>(initialEvents);
  const [khataRecords, setKhataRecords] = useState<KhataRecord[]>(initialKhata);

  // Shopkeeper state
  const [selectedMerchantStore, setSelectedMerchantStore] = useState<string>('store-1');
  const [voiceInputText, setVoiceInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceLog, setVoiceLog] = useState<{ text: string; time: string; status: 'success' | 'parsed' | 'info' | 'error'; parsedData?: any }[]>([
    { text: "Say it to stock it. Try clicking one of the presets!", time: "System Start", status: "info" }
  ]);
  
  // Flash Sales State
  const [selectedProductForFlash, setSelectedProductForFlash] = useState<string>('101');
  const [flashDiscountInput, setFlashDiscountInput] = useState<number>(20);
  const [flashSales, setFlashSales] = useState<{ id: string; storeId: string; productId: string; productName: string; oldPrice: number; promoPrice: number; discountPercent: number; secondsRemaining: number }[]>([
    { id: 'fs-1', storeId: 'store-1', productId: '101', productName: 'Parle-G Gold Biscuit (800g)', oldPrice: 10, promoPrice: 8, discountPercent: 20, secondsRemaining: 360 }
  ]);

  // Promotions form State
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDesc, setNewEventDesc] = useState('');
  const [newEventDiscount, setNewEventDiscount] = useState(15);

  // Referral states
  const [referralCode, setReferralCode] = useState('SYNC98453');
  const [referrals, setReferrals] = useState<{ name: string; type: 'Store' | 'Family'; status: 'Registered' | 'First Sale Completed'; reward: string }[]>([
    { name: 'Kishore Flour Mill', type: 'Store', status: 'First Sale Completed', reward: '0% UPI fees active' },
    { name: 'Mehta Household', type: 'Family', status: 'Registered', reward: '100 points pending milestone' }
  ]);
  const [newReferralName, setNewReferralName] = useState('');
  const [newReferralType, setNewReferralType] = useState<'Store' | 'Family'>('Family');

  // Family Customer states
  const [selectedTargetStore, setSelectedTargetStore] = useState<string>('store-1');
  const [cart, setCart] = useState<{ productId: string; name: string; price: number; quantity: number }[]>([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'select' | 'processing' | 'done'>('select');
  const [selectedUpiProvider, setSelectedUpiProvider] = useState<string>('gpay');
  const [familyCode, setFamilyCode] = useState('984 510');
  const [isGeneratingCode, setIsGeneratingCode] = useState(false);

  // Notifications State
  const [toasts, setToasts] = useState<{ id: string; text: string; type: 'success' | 'alert' | 'info' }[]>([]);

  // Onboarding Wizard State
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [onboardingRole, setOnboardingRole] = useState<'shopkeeper' | 'family'>('shopkeeper');
  const [onboardingStep, setOnboardingStep] = useState<number>(1);

  // Shopkeeper onboarding forms
  const [onboardStoreName, setOnboardStoreName] = useState('New Indian Provision Bazar');
  const [onboardOpenTime, setOnboardOpenTime] = useState('08:00 AM');
  const [onboardCloseTime, setOnboardCloseTime] = useState('09:30 PM');
  const [onboardDiscount, setOnboardDiscount] = useState<number>(10);
  const [onboardInventoryItems, setOnboardInventoryItems] = useState<{ name: string; price: number; stock: number; category: string }[]>([
    { name: 'Fresh Paneer Block (200g)', price: 85, stock: 40, category: 'Dairy' },
    { name: 'Aashirvaad Shudh Atta (5kg)', price: 260, stock: 15, category: 'Staples' }
  ]);
  const [newOnboardName, setNewOnboardName] = useState('');
  const [newOnboardPrice, setNewOnboardPrice] = useState('40');
  const [newOnboardStock, setNewOnboardStock] = useState('25');
  const [newOnboardCategory, setNewOnboardCategory] = useState('Staples');
  const [onboardUpiProvider, setOnboardUpiProvider] = useState('bhim');
  const [onboardMerchantUpiHandle, setOnboardMerchantUpiHandle] = useState('bazarretail@okaxis');

  // Family onboarding forms
  const [onboardFamilyName, setOnboardFamilyName] = useState('Mishra Household #2');
  const [onboardFamilyPhone, setOnboardFamilyPhone] = useState('+91 94310 99824');
  const [onboardLinkedStoreId, setOnboardLinkedStoreId] = useState('store-1');
  const [onboardKhataLimit, setOnboardKhataLimit] = useState<number>(5000);

  // Ticking timers for Flash Sales
  useEffect(() => {
    const interval = setInterval(() => {
      setFlashSales(prev => 
        prev.map(sale => {
          if (sale.secondsRemaining <= 1) {
            // Expire and revert price
            return null;
          }
          return { ...sale, secondsRemaining: sale.secondsRemaining - 1 };
        }).filter(Boolean) as any
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const addToast = (text: string, type: 'success' | 'alert' | 'info' = 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Helper parser for simulated voice dictation
  const handleSimulateVoiceCommand = (presetText?: string) => {
    const commandText = presetText || voiceInputText;
    if (!commandText.trim()) return;

    setIsListening(true);
    addToast("Listening & processing speech trigger...", "info");

    setTimeout(() => {
      setIsListening(false);
      const cleaned = commandText.trim();
      const now = new Date().toLocaleTimeString();

      // Heuristic parsing engine
      // Examples: 
      // "Add 20 Parle-G Gold Biscuit (800g) for 10 rupees" -> quantity: 20, item: Parle-G Gold Biscuit, price: 10
      // "Stock 35 packets of Tata Salt for 28"
      // "Restock Britannia Marie Gold Pack with 40 units"
      let parsedItem = "Unknown Product";
      let quantity = 10;
      let price = 20;
      let matched = false;

      // Simple match expressions
      const numberMatches = cleaned.match(/\d+/g);
      const parsedNums = numberMatches ? numberMatches.map(Number) : [];

      if (cleaned.toLowerCase().includes('parle-g') || cleaned.toLowerCase().includes('parle')) {
        parsedItem = "Parle-G Gold Biscuit (800g)";
        quantity = parsedNums[0] || 20;
        price = 10;
        matched = true;
      } else if (cleaned.toLowerCase().includes('salt') || cleaned.toLowerCase().includes('tata')) {
        parsedItem = "Tata Salt Iodized 1kg";
        quantity = parsedNums[0] || 35;
        price = 28;
        matched = true;
      } else if (cleaned.toLowerCase().includes('maggi')) {
        parsedItem = "Maggi 2-Minute Noodles pack";
        quantity = parsedNums[0] || 50;
        price = 14;
        matched = true;
      } else if (cleaned.toLowerCase().includes('marie') || cleaned.toLowerCase().includes('britannia')) {
        parsedItem = "Britannia Marie Gold Pack";
        quantity = parsedNums[0] || 40;
        price = 30;
        matched = true;
      } else {
        // Fallback or generic parser
        const matchAdd = cleaned.match(/(?:add|stock|restock)\s+(\d+)\s+([\w\s]+?)\s+(?:for|at)\s+(\d+)/i);
        if (matchAdd) {
          quantity = parseInt(matchAdd[1]);
          parsedItem = matchAdd[2].trim();
          price = parseInt(matchAdd[3]);
          matched = true;
        } else {
          // If custom item is spoken
          parsedItem = cleaned.replace(/(add|stock|restock|packets|units|rupees|each|for|\d+)/gi, '').trim();
          quantity = parsedNums[0] || 15;
          price = parsedNums[1] || 45;
          matched = parsedItem.length > 2;
        }
      }

      if (matched) {
        // Update store inventory
        setStores(prev => prev.map(s => {
          if (s.id === selectedMerchantStore) {
            // Find if item exists, else append
            const itemIdx = s.items.findIndex(item => item.name.toLowerCase().includes(parsedItem.toLowerCase()) || parsedItem.toLowerCase().includes(item.name.toLowerCase()));
            let updatedItems = [...s.items];
            if (itemIdx >= 0) {
              updatedItems[itemIdx] = { 
                ...updatedItems[itemIdx], 
                stock: updatedItems[itemIdx].stock + quantity,
                price: price || updatedItems[itemIdx].price
              };
            } else {
              updatedItems.push({
                id: (Date.now() + Math.random()).toString(),
                name: parsedItem,
                price: price || 50,
                stock: quantity,
                category: 'Uncategorized'
              });
            }
            return { ...s, items: updatedItems };
          }
          return s;
        }));

        setVoiceLog(prev => [
          { 
            text: cleaned, 
            time: now, 
            status: 'success',
            parsedData: { item: parsedItem, quantity, price }
          },
          ...prev
        ]);
        addToast(`Voice parsed successfully: Added ${quantity} of ${parsedItem}!`, "success");
      } else {
        setVoiceLog(prev => [
          { 
            text: `Command tried: "${cleaned}" but could not isolate product name and quantifiers cleanly.`, 
            time: now, 
            status: 'error' 
          },
          ...prev
        ]);
        addToast("Voice processing failed. Use simplified terms or click a preset.", "alert");
      }
      setVoiceInputText('');
    }, 1200);
  };

  // Onboarding action handlers
  const handleAddNewOnboardItem = () => {
    if (!newOnboardName.trim()) {
      addToast("Please enter an item name.", "alert");
      return;
    }
    const priceNum = parseFloat(newOnboardPrice) || 10;
    const stockNum = parseInt(newOnboardStock) || 15;
    
    setOnboardInventoryItems(prev => [
      ...prev,
      {
        name: newOnboardName.trim(),
        price: priceNum,
        stock: stockNum,
        category: newOnboardCategory
      }
    ]);
    
    setNewOnboardName('');
    addToast(`Added "${newOnboardName}" to staging inventory list!`, "success");
  };

  const handleRemoveOnboardItem = (index: number) => {
    setOnboardInventoryItems(prev => prev.filter((_, i) => i !== index));
    addToast("Removed item from staging inventory.", "info");
  };

  const handleFinishShopkeeperOnboarding = () => {
    if (!onboardStoreName.trim()) {
      addToast("Please specify a Storefront Name.", "alert");
      return;
    }
    if (onboardInventoryItems.length === 0) {
      addToast("Please add at least one inventory product to launch your store.", "alert");
      return;
    }
    if (!onboardMerchantUpiHandle.trim()) {
      addToast("Please specify a Merchant UPI handle.", "alert");
      return;
    }

    const newStoreId = 'store-' + Date.now();
    
    // Create new Store Item
    const newStore: StoreItem = {
      id: newStoreId,
      name: onboardStoreName.trim(),
      distance: `${Math.floor(100 + Math.random() * 800)}m away`,
      rating: 5.0,
      openTime: onboardOpenTime,
      closeTime: onboardCloseTime,
      discount: onboardDiscount,
      coordinates: { 
        x: Math.floor(20 + Math.random() * 60), 
        y: Math.floor(20 + Math.random() * 60) 
      },
      items: onboardInventoryItems.map((item, idx) => ({
        id: `onboard-prod-${idx}-${Date.now()}`,
        name: item.name,
        price: item.price,
        stock: item.stock,
        category: item.category
      }))
    };

    // Prepend new store in setStores
    setStores(prev => [newStore, ...prev]);
    
    // Auto focus as merchant store
    setSelectedMerchantStore(newStoreId);
    
    // Select this store in target store as well
    setSelectedTargetStore(newStoreId);

    addToast(`🎉 Storefront "${onboardStoreName}" is now LIVE! Neighbors can discover you.`, "success");
    
    // Close modal and set active tab
    setShowOnboarding(false);
    setActiveTab('shopkeeper');
    setOnboardingStep(1);
  };

  const handleFinishFamilyOnboarding = () => {
    if (!onboardFamilyName.trim()) {
      addToast("Please specify a Family Head Name.", "alert");
      return;
    }
    if (!onboardFamilyPhone.trim()) {
      addToast("Please provide a representative phone number.", "alert");
      return;
    }

    // Identify linked store name
    const linkedStore = stores.find(s => s.id === onboardLinkedStoreId);
    if (!linkedStore) {
      addToast("Please select a store to link your Khata account.", "alert");
      return;
    }

    // Create a new Khata trust ledger
    const newKhata: KhataRecord = {
      id: 'khata-' + Date.now(),
      familyName: onboardFamilyName.trim(),
      phone: onboardFamilyPhone.trim(),
      lastActive: 'Just registered',
      dueAmount: 0,
      limit: onboardKhataLimit,
      paymentHistory: []
    };

    setKhataRecords(prev => [newKhata, ...prev]);
    
    addToast(`🎉 Connected to ${linkedStore.name}! Initial Khata Limit of ₹${onboardKhataLimit} active.`, "success");
    
    setShowOnboarding(false);
    setActiveTab('family');
    setOnboardingStep(1);
  };

  // Launch simulated Flash Sale
  const handleLaunchFlashSale = () => {
    const selectedStoreObj = stores.find(s => s.id === selectedMerchantStore);
    if (!selectedStoreObj) return;

    const prod = selectedStoreObj.items.find(i => i.id === selectedProductForFlash);
    if (!prod) {
      addToast("Please select a valid product first.", "alert");
      return;
    }

    const discountMultiplier = (100 - flashDiscountInput) / 100;
    const promoPrice = Math.round(prod.price * discountMultiplier * 10) / 10;

    const newFlash = {
      id: 'fs-' + Date.now(),
      storeId: selectedMerchantStore,
      productId: selectedProductForFlash,
      productName: prod.name,
      oldPrice: prod.price,
      promoPrice: promoPrice,
      discountPercent: flashDiscountInput,
      secondsRemaining: 180 // 3 minutes duration
    };

    setFlashSales(prev => [...prev, newFlash]);
    addToast(`⚡ Flash Sale launched for ${prod.name}! Neighbors notified.`, "success");
  };

  // Create customized local event
  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventDesc) {
      addToast("Please fill in event fields", "alert");
      return;
    }

    const selectedStoreObj = stores.find(s => s.id === selectedMerchantStore);
    const storeLabel = selectedStoreObj ? selectedStoreObj.name : 'Local Merchant';

    const newEvt: EventItem = {
      id: 'evt-' + Date.now(),
      title: newEventTitle,
      storeName: storeLabel,
      date: 'Next Saturday',
      time: '9:00 AM - 6:00 PM',
      description: newEventDesc,
      discountCode: 'LOCAL' + Math.floor(100 + Math.random() * 900),
      discountAmount: newEventDiscount
    };

    setEvents(prev => [newEvt, ...prev]);
    setNewEventTitle('');
    setNewEventDesc('');
    addToast(`📢 Event "${newEventTitle}" posted to neighborhood feed!`, "success");
  };

  // Referral creator
  const handleAddReferral = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReferralName.trim()) return;

    const rewardLabel = newReferralType === 'Store' 
      ? '0% UPI transactions for 3 months' 
      : '300 loyalty points upon opening';

    setReferrals(prev => [
      {
        name: newReferralName,
        type: newReferralType,
        status: 'Registered',
        reward: rewardLabel
      },
      ...prev
    ]);
    setNewReferralName('');
    addToast(`Referral invitation active code linked!`, "success");
  };

  // Custom code generator
  const handleGenerateCode = () => {
    setIsGeneratingCode(true);
    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setFamilyCode(`${code.slice(0, 3)} ${code.slice(3)}`);
      setIsGeneratingCode(false);
      addToast("Secure 6-digit dynamic token generated!", "success");
    }, 6000);
  };

  // Khata ledger credit reminder simulated trigger
  const handleTriggerKhataReminder = (record: KhataRecord) => {
    addToast(`Automated WhatsApp & SMS payment nudge dispatched to ${record.familyName}!`, "success");
  };

  // Checkout operations
  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0) {
      addToast("Item currently out of stock!", "alert");
      return;
    }

    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          addToast("Cannot add more than active shelf stock.", "alert");
          return prev;
        }
        return prev.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
    addToast(`${product.name} added to digital basket`, "success");
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.productId === productId) {
          const targetStoreObj = stores.find(s => s.id === selectedTargetStore);
          const storeProd = targetStoreObj?.items.find(pi => pi.id === productId);
          const maxStock = storeProd ? storeProd.stock : 100;

          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          if (newQty > maxStock) {
            addToast("Limit reached based on shop stock.", "alert");
            return item;
          }
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(Boolean) as any;
    });
  };

  const calculateCartTotal = () => {
    // Check if store has active discount
    const currentStore = stores.find(s => s.id === selectedTargetStore);
    const storeDiscount = currentStore ? currentStore.discount : 0;
    
    // Sum pricing and subtract discount percentage if applicable
    const subtotal = cart.reduce((acc, item) => {
      // Check if item is in a flash sale
      const activeFlash = flashSales.find(fs => fs.productId === item.productId && fs.storeId === selectedTargetStore);
      const unitPrice = activeFlash ? activeFlash.promoPrice : item.price;
      return acc + (unitPrice * item.quantity);
    }, 0);

    const discountAmount = Math.round(subtotal * (storeDiscount / 100));
    return {
      subtotal,
      discount: discountAmount,
      total: subtotal - discountAmount
    };
  };

  const handleProcessPayment = () => {
    setCheckoutStep('processing');
    setTimeout(() => {
      // Adjust store inventory on purchase
      setStores(prev => prev.map(s => {
        if (s.id === selectedTargetStore) {
          return {
            ...s,
            items: s.items.map(item => {
              const cartItem = cart.find(ci => ci.productId === item.id);
              if (cartItem) {
                return { ...item, stock: Math.max(0, item.stock - cartItem.quantity) };
              }
              return item;
            })
          };
        }
        return s;
      }));

      // If user checks out items, simulate potential Khata payment too
      setCheckoutStep('done');
      setCart([]);
      addToast("UPI Payment verified & transaction settled instantly!", "success");
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 font-sans text-slate-900 selection:bg-[#10B981]/20 relative overflow-x-hidden">
      
      {/* Dynamic Background Organic Blobs for Visual depth */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-100/30 rounded-full blur-3xl -z-10 floating-background-glow-1 select-none pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-indigo-100/20 rounded-full blur-3xl -z-10 floating-background-glow-2 select-none pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[10%] w-[500px] h-[500px] bg-teal-100/30 rounded-full blur-3xl -z-10 floating-background-glow-1 select-none pointer-events-none" />

      {/* Toast Notification Deck */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full">
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, y: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`shadow-lg border pl-4 pr-5 py-3.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider bg-white/95 backdrop-blur-md rounded-2xl border-l-4 ${
                t.type === 'success' ? 'border-l-[#10B981] text-slate-800' :
                t.type === 'alert' ? 'border-l-red-500 text-slate-800' : 'border-l-indigo-600 text-slate-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {t.type === 'success' && <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />}
                {t.type === 'alert' && <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />}
                {t.type === 'info' && <Bell className="w-4 h-4 text-indigo-500 shrink-0" />}
                <span>{t.text}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modern Floating Glass Top Navigation Bar */}
      <nav className="sticky top-4 mx-4 xl:mx-auto max-w-7xl z-40 bg-white/85 backdrop-blur-md border border-slate-200/70 shadow-lg shadow-black/[0.02] rounded-3xl px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-300">
        <div className="flex items-center gap-2.5 cursor-pointer select-none shrink-0" onClick={() => setActiveTab('landing')}>
          <motion.div 
            whileHover={{ rotate: 12, scale: 1.05 }}
            className="w-9 h-9 sm:w-10 sm:h-10 bg-slate-900 flex items-center justify-center p-1.5 sm:p-2 rounded-2xl text-white relative shadow-sm"
          >
            <Store className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#10B981]" />
            <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#10B981] rounded-full ring-2 ring-white" />
          </motion.div>
          <div>
            <div className="flex items-center gap-1 sm:gap-1.5 leading-none">
              <span className="text-base sm:text-lg font-black tracking-tight text-slate-900 lowercase font-sans">local<span className="text-[#10B981]">sync</span></span>
              <span className="bg-[#10B981]/15 text-[#10B981] font-extrabold text-[7px] sm:text-[8px] tracking-widest px-1 sm:px-1.5 py-0.5 rounded-lg uppercase">UPI 2.0</span>
            </div>
            <span className="hidden md:block text-[9px] text-slate-400 font-extrabold uppercase tracking-wider mt-1">Neighborhood Scale Ecosystem</span>
          </div>
        </div>

        {/* Desktop navigation links */}
        <div className="hidden lg:flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100/50 p-1 rounded-full border border-slate-100 font-sans">
          <button 
            onClick={() => setActiveTab('landing')} 
            className={`transition-all duration-200 rounded-full px-4 py-2 cursor-pointer ${activeTab === 'landing' ? 'bg-white text-slate-950 shadow-xs ring-1 ring-black/[0.02]' : 'hover:text-slate-950 bg-transparent'}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('shopkeeper')} 
            className={`transition-all duration-200 rounded-full px-4 py-2 cursor-pointer ${activeTab === 'shopkeeper' ? 'bg-white text-[#10B981] shadow-xs ring-1 ring-black/[0.02]' : 'hover:text-[#10B981] bg-transparent'}`}
          >
            Shopkeeper Workspace
          </button>
          <button 
            onClick={() => setActiveTab('family')} 
            className={`transition-all duration-200 rounded-full px-4 py-2 cursor-pointer ${activeTab === 'family' ? 'bg-white text-[#10B981] shadow-xs ring-1 ring-black/[0.02]' : 'hover:text-slate-950 bg-transparent'}`}
          >
            Family Simulator
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-1 font-sans">
          {/* Quick Sandbox Selector with full pill design */}
          <div className="p-0.5 sm:p-1 bg-slate-100/90 border border-slate-200/50 rounded-full flex items-center shadow-inner">
            <button 
              onClick={() => { setActiveTab('shopkeeper'); addToast("Switched to Shopkeeper dashboard emulator", "info"); }}
              className={`rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${activeTab === 'shopkeeper' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Shopkeeper
            </button>
            <button 
              onClick={() => { setActiveTab('family'); addToast("Switched to Family & Neighborhood Map hub", "info"); }}
              className={`rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${activeTab === 'family' ? 'bg-[#10B981] text-slate-950 shadow-sm' : 'text-slate-500 hover:text-[#10B981]'}`}
            >
              Family View
            </button>
          </div>
        </div>
      </nav>

      {/* Main Body Grid */}
      <main className="flex-1 relative">
        <AnimatePresence mode="wait">
          {activeTab === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full"
            >
            {/* Split Screen Hero Section */}
            <header className="bg-white border-b border-slate-100 py-10 lg:py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Hero Left Content */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-100/70 text-slate-700 rounded-full border border-slate-200/60 text-[10px] font-bold uppercase tracking-widest shadow-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                    India Stack & ABDM Compliant
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0F172A] leading-[1.08] tracking-tight">
                    Digitalize your <br className="hidden sm:inline" /> neighbourhood shop <br />
                    <span className="text-[#10B981]">in 60 seconds.</span>
                  </h1>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                    LocalSync bridges the digital divide for local vendors through conversational voice inventory stocking, direct digital ledger (Family-Khata), instant UPI-compliant digital payment settlements, and a live web storefront for local households.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <motion.button 
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => { setActiveTab('shopkeeper'); addToast("Opening Merchant Simulator panel", "info"); }}
                      className="px-6 py-3 bg-[#0F172A] text-white font-extrabold text-xs uppercase tracking-wider hover:bg-[#10B981] hover:text-slate-950 transition-all rounded-xl flex items-center gap-2 shadow-sm cursor-pointer"
                    >
                      <Store className="w-4 h-4 text-[#10B981]" />
                      Download for Shopkeepers
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => { setActiveTab('family'); addToast("Opening Resident Discovery Portal", "info"); }}
                      className="px-6 py-3 bg-white border border-slate-200 text-[#0F172A] font-extrabold text-xs uppercase tracking-wider hover:bg-slate-50 transition-all rounded-xl flex items-center gap-2 shadow-sm cursor-pointer"
                    >
                      <MapPin className="w-4 h-4 text-slate-500" />
                      View Resident Map App
                    </motion.button>
                  </div>

                  {/* Trusted integrations mini bar */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-6 text-slate-400">
                    <span className="text-[10px] uppercase font-bold tracking-widest">Integration Compliance:</span>
                    <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
                      <span className="text-slate-800 border-r pr-3 border-slate-200">NPCI-UPI</span>
                      <span className="text-slate-800 border-r pr-3 border-slate-200">INDIA STACK</span>
                      <span className="text-slate-800">ABDM MEDICAL</span>
                    </div>
                  </div>
                </div>

                {/* Hero Right Content - Interactive Life-style Interactive Mockup */}
                <div className="lg:col-span-6 flex justify-center">
                  <div className="w-full max-w-md bg-slate-900 text-white p-5 shadow-2xl border border-slate-800 rounded-3xl relative select-none">
                    <div className="absolute top-3 right-3 bg-[#10B981] text-slate-950 font-black text-[8px] px-2.0 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                      Live Preview Demo
                    </div>
                    {/* Simulator inner */}
                    <div className="border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                        <div>
                          <div className="text-[11px] font-bold tracking-wide uppercase">Sharma General Store</div>
                          <div className="text-[9px] text-slate-400 font-mono">Merchant Terminal #0492</div>
                        </div>
                      </div>
                      <Volume2 className="w-4 h-4 text-slate-400" />
                    </div>

                    {/* Simulation Console Screen preview */}
                    <div className="bg-slate-950/85 p-4 border border-slate-800/60 space-y-4 rounded-2xl shadow-inner">
                      <div className="flex items-start gap-2.5">
                        <div className="w-7 h-7 rounded-xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center p-1 text-xs shrink-0">
                          🎤
                        </div>
                        <div className="space-y-1">
                          <p className="text-[10px] text-slate-500 italic">"Sharma-ji says:"</p>
                          <p className="text-xs font-medium text-slate-205">"Add 20 packets of Parle-G of 10 rupees each and restock 15 bags of salt"</p>
                        </div>
                      </div>

                      <div className="border-t border-dashed border-slate-800/80 pt-3 text-[10px]">
                        <p className="text-[#10B981] font-bold uppercase tracking-wider mb-2">✓ AI voice parser response:</p>
                        <div className="bg-slate-900 p-3 space-y-1.5 font-mono text-[9px] rounded-xl border border-slate-800/50">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Added Item:</span>
                            <span className="text-white font-medium">Parle-G Gold Biscuit</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Quantity added:</span>
                            <span className="text-[#10B981] font-bold">+20 packs</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Updated Stock:</span>
                            <span className="text-white font-medium">45 units</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 text-center text-[10px] text-slate-400 font-medium">
                      Our system converts raw spoken vernacular into verified database inventory schema updates instantly.
                    </div>
                  </div>
                </div>

              </div>
            </header>

            {/* Feature Showcase Grid - 4 Clean Cards */}
            <section className="py-12 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-8">
                <div className="text-center max-w-xl mx-auto mb-10">
                  <h2 className="text-2xl sm:text-3xl font-black uppercase text-slate-900 tracking-tight">
                    Engineered to drive localized trust
                  </h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-2">
                    Four bespoke technology pillars enabling synchronous digital commerce in micro-neighborhood areas.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
                  {/* Voice-Stocking */}
                  <div className="bg-white border border-slate-200/60 p-6 rounded-3xl flex flex-col justify-between hover:border-[#10B981] hover:shadow-lg transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 bg-[#10B981]/10 text-slate-950 flex items-center justify-center mb-4 rounded-2xl">
                        <Mic className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <h3 className="text-base font-bold uppercase text-slate-900 mb-1.5">Voice-Stocking</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        Say it to stock it. Simply state your arrivals verbally in your regional dialect. No barcodes, no typing.
                      </p>
                    </div>
                    <button 
                      onClick={() => { setActiveTab('shopkeeper'); }}
                      className="mt-6 text-[10px] uppercase font-bold text-[#10B981] tracking-wider inline-flex items-center gap-1 hover:gap-2 transition-all self-start bg-transparent cursor-pointer"
                    >
                      Try Voice simulator <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Family-Khata */}
                  <div className="bg-white border border-slate-200/60 p-6 rounded-3xl flex flex-col justify-between hover:border-[#10B981] hover:shadow-lg transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 bg-[#10B981]/10 text-slate-950 flex items-center justify-center mb-4 rounded-2xl">
                        <BookOpen className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <h3 className="text-base font-bold uppercase text-slate-900 mb-1.5">Family-Khata Ledger</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        Extend and manage neighborhood trust safely. Track credit periods with dynamic, automated reminders.
                      </p>
                    </div>
                    <button 
                      onClick={() => { setActiveTab('shopkeeper'); }}
                      className="mt-6 text-[10px] uppercase font-bold text-[#10B981] tracking-wider inline-flex items-center gap-1 hover:gap-2 transition-all self-start bg-transparent cursor-pointer"
                    >
                      View Khata tool <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Flash-Sales */}
                  <div className="bg-white border border-slate-200/60 p-6 rounded-3xl flex flex-col justify-between hover:border-[#10B981] hover:shadow-lg transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 bg-[#10B981]/10 text-slate-950 flex items-center justify-center mb-4 rounded-2xl">
                        <Tag className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <h3 className="text-base font-bold uppercase text-slate-900 mb-1.5">3-Second Flash Sales</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        Got excess perishables? Launch flash savings in 3 seconds to drive instant pedestrian footfall.
                      </p>
                    </div>
                    <button 
                      onClick={() => { setActiveTab('shopkeeper'); }}
                      className="mt-6 text-[10px] uppercase font-bold text-[#10B981] tracking-wider inline-flex items-center gap-1 hover:gap-2 transition-all self-start bg-transparent cursor-pointer"
                    >
                      Launch Discount <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Family Loyalty */}
                  <div className="bg-white border border-slate-200/60 p-6 rounded-3xl flex flex-col justify-between hover:border-[#10B981] hover:shadow-lg transition-all duration-300">
                    <div>
                      <div className="w-10 h-10 bg-[#10B981]/10 text-slate-950 flex items-center justify-center mb-4 rounded-2xl">
                        <Users className="w-5 h-5 text-[#10B981]" />
                      </div>
                      <h3 className="text-base font-bold uppercase text-slate-900 mb-1.5">Family Loyalty Circle</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        Reward local families who purchase repeatedly with points redeemable in cash-discounts automatically.
                      </p>
                    </div>
                    <button 
                      onClick={() => { setActiveTab('family'); }}
                      className="mt-6 text-[10px] uppercase font-bold text-[#10B981] tracking-wider inline-flex items-center gap-1 hover:gap-2 transition-all self-start bg-transparent cursor-pointer"
                    >
                      Simulate points <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* COMPOSITE INTERACTIVE VIEW FINDER BAR */}
            <section className="py-2.5 bg-[#0F172A] text-slate-350 text-xs px-4 text-center font-bold tracking-widest uppercase">
              ✨ SCROLL BELOW OR CLICK NAVIGATION TO INTERACT WITH THE FUNCTIONAL WORKSPACE CLIENT ✨
            </section>

            {/* REAL-TIME SIMULATOR HIGHLIGHT - Playback / Demonstration */}
            <section className="py-12 bg-white border-t border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left Column - Demonstration Metadata */}
                  <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-black uppercase text-slate-950 tracking-tight">
                        Empowering non-tech merchants
                      </h2>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2.5">
                        Our interactive voice module parses unstructured regional dialects into database structured counts instantly. This removes the barrier for merchants who cannot read or write English fluently.
                      </p>

                      <div className="space-y-4 pt-5">
                        <div className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-[#10B981] mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-black uppercase text-slate-800">Local Area Map Discoverability</p>
                            <p className="text-slate-500 text-xs leading-relaxed">Residents can directly search nearby stores to check stock status before leaving home.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-[#10B981] mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-black uppercase text-slate-800">Zero-Leaking Ledger Settlements</p>
                            <p className="text-slate-500 text-xs leading-relaxed">Khata digital updates are synchronized through real-time push confirmation with QR links.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 flex gap-4 font-sans">
                      <motion.button 
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => { setActiveTab('shopkeeper'); }} 
                        className="px-5 py-2.5 bg-[#10B981] hover:bg-emerald-600 text-slate-950 font-black text-[10px] uppercase tracking-wider rounded-xl transition shadow-xs cursor-pointer"
                      >
                        Enter Shopkeeper Terminal
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => { setActiveTab('family'); }} 
                        className="px-5 py-2.5 bg-[#0F172A] hover:bg-slate-800 text-white font-black text-[10px] uppercase tracking-wider rounded-xl transition shadow-xs cursor-pointer"
                      >
                        Launch Store map
                      </motion.button>
                    </div>
                  </div>

                  {/* Right Column - Success Stories & Merchant Accolades */}
                  <div className="lg:col-span-7 bg-slate-50 p-6 border border-slate-200/60 rounded-3xl shadow-xs font-sans">
                    <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4 text-center">
                      ACTUAL MERCHANT LANDINGS & TESTIMONIALS
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Story 1 */}
                      <div className="bg-white p-5 border border-slate-100 rounded-2xl flex flex-col justify-between hover:shadow-md transition duration-250">
                        <p className="text-xs italic text-slate-600 leading-relaxed">
                          "Setting prices used to require typing on my child's computer. With LocalSync Voice-Stocking, I just hold the button and speak. It has reduced stock calculation time from hours to minutes!"
                        </p>
                        <div className="mt-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-[#10B981]/15 flex items-center justify-center font-black text-xs text-[#10B981]">
                            RS
                          </div>
                          <div>
                            <p className="text-xs font-extrabold text-slate-900 leading-none">Ramesh Sharma</p>
                            <p className="text-[9px] text-[#10B981] uppercase font-black tracking-widest mt-1">Sharma General Store</p>
                          </div>
                        </div>
                      </div>

                      {/* Story 2 */}
                      <div className="bg-white p-5 border border-slate-100 rounded-2xl flex flex-col justify-between hover:shadow-md transition duration-250">
                        <p className="text-xs italic text-slate-600 leading-relaxed">
                          "Our neighborhood credit ledger (Khata) had recurring disputes because paper scraps would disappear. Digitizing this with reminders meant my cash settlements are 40% faster this month."
                        </p>
                        <div className="mt-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-[#10B981]/15 flex items-center justify-center font-black text-xs text-[#10B981]">
                            GK
                          </div>
                          <div>
                            <p className="text-xs font-extrabold text-slate-900 leading-none">Gopal Khurana</p>
                            <p className="text-[9px] text-[#10B981] uppercase font-black tracking-widest mt-1">Khurana Provisions</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 text-center bg-[#10B981]/10 p-3 border border-[#10B981]/20 rounded-xl">
                      <span className="text-[11px] text-emerald-800 font-extrabold uppercase tracking-wider block">
                        📢 Average vendor saves up to 14 hours per week & registers 22% foot traffic increase!
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* TRUST & COMPLIANCE STACK FLAGSHIP FOOTER BAR */}
            <section className="bg-slate-900 text-white py-10 px-4 sm:px-8">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-5 h-5 text-[#10B981]" />
                    <span className="text-sm font-bold uppercase tracking-wider">REGULATED GOVERNANCE STANDARDS</span>
                  </div>
                  <p className="text-slate-400 text-xs max-w-xl">
                    LocalSync complies strictly with Reserve Bank of India (RBI) fintech sandbox protocols, utilizing open APIs for safe electronic fund settlement & ABHA Medical compliance standards.
                  </p>
                </div>
                <div className="flex items-center gap-6 grayscale opacity-65 flex-wrap">
                  <span className="font-mono text-xl tracking-tighter uppercase font-extrabold text-white">NPCI · UPI</span>
                  <span className="font-sans text-xs uppercase font-black tracking-widest">INDIA STACK</span>
                  <span className="font-sans text-[11px] font-bold border px-1 border-slate-400 uppercase">ABDM</span>
                </div>
              </div>
            </section>

          </motion.div>
        )}

        {/* WORKSPACE SHADOW 1: MERCHANT / SHOPKEEPER DASHBOARD TERMINAL */}
        {activeTab === 'shopkeeper' && (
          <motion.div
            key="shopkeeper"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="max-w-7xl mx-auto px-4 sm:px-8 py-8"
          >

            {/* Interactive Onboarding Prompt Banner */}
            <div className="mb-6 bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-6 border-l-4 border-[#10B981] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-md">
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#10B981] animate-pulse" />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#10B981]">Interactive Setup Tour</span>
                </div>
                <h3 className="text-base font-black uppercase tracking-tight">Need a custom Digital Storefront?</h3>
                <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                  Run our 3-step interactive onboarding walkthrough to define your business hours, populate custom inventory arrays, connect transaction-free UPI handles, and generate physical mock scanner codes!
                </p>
              </div>
              <button 
                onClick={() => {
                  setOnboardingRole('shopkeeper');
                  setOnboardingStep(1);
                  setShowOnboarding(true);
                  addToast("Starting Shopkeeper Onboarding Walkthrough!", "info");
                }}
                className="py-2.5 px-5 bg-[#10B981] hover:bg-emerald-600 text-slate-950 font-black text-xs uppercase tracking-wider transition whitespace-nowrap"
              >
                Launch Onboarding Wizard
              </button>
            </div>
            
            {/* Workspace Header */}
            <div className="bg-white border border-slate-200 p-5 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#10B981] tracking-widest block mb-1">Interactive Sandbox Console</span>
                <h1 className="text-2xl font-black text-slate-900 uppercase">Shopkeeper Control Terminal</h1>
                <p className="text-xs text-slate-500 mt-1">Simulate real merchant operations, stock items by voice assistant, and broadcast instantaneous discounts.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-600 font-medium select-none">Active Merchant:</span>
                <select 
                  value={selectedMerchantStore}
                  onChange={(e) => {
                    setSelectedMerchantStore(e.target.value);
                    addToast(`Merchant store focus switched!`, "info");
                  }}
                  className="bg-slate-50 border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-800"
                >
                  {stores.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Control Panel Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* LEFT COLUMN: Voice input system & Inventory Stock */}
              <div className="lg:col-span-7 space-y-8">
                
                {/* Voice Stocking simulator block */}
                <div className="bg-white border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center justify-between border-b pb-3">
                    <div className="flex items-center gap-2">
                      <Mic className="w-4.5 h-4.5 text-[#10B981]" />
                      <h2 className="text-sm font-bold uppercase text-slate-900 tracking-wider">Voice Assisted Stocking Simulation</h2>
                    </div>
                    <span className="text-[10px] bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20 font-bold px-1.5 py-0.5 uppercase tracking-wider flex items-center gap-1">
                      <Volume2 className="w-3 h-3 text-[#10B981]" /> Voice Engine Native
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Test how our technology converts natural speech commands in Hindi or English (unstructured language) directly into updated inventory counts.
                  </p>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">Simulate Microphone Trigger</label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input 
                        type="text"
                        placeholder='Type spoken command, or click presets below e.g. "Add 20 Parle-G for 10 rupees"'
                        value={voiceInputText}
                        onChange={(e) => setVoiceInputText(e.target.value)}
                        onKeyDown={(e) => { if(e.key === 'Enter') handleSimulateVoiceCommand(); }}
                        className="flex-1 bg-slate-50 border border-slate-250/60 px-4 py-3 text-xs text-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981]/40 focus:border-[#10B981] focus:bg-white transition-all duration-300"
                      />
                      <motion.button 
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleSimulateVoiceCommand()}
                        disabled={isListening}
                        className={`px-5 py-3 rounded-xl flex items-center justify-center font-black text-xs uppercase tracking-wider text-white gap-2 transition-all cursor-pointer ${isListening ? 'bg-orange-500 shadow-md shadow-orange-500/20' : 'bg-[#10B981] hover:bg-emerald-600 shadow-md shadow-[#10B981]/10'}`}
                      >
                        <Mic className={`w-4 h-4 ${isListening ? 'animate-bounce' : ''}`} />
                        {isListening ? 'Processing...' : 'Simulate Mic'}
                      </motion.button>
                    </div>
                  </div>

                  {/* Spoken command presets */}
                  <div className="space-y-2.5 pt-1">
                    <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider block">Or Instant Click voice presets</span>
                    <div className="flex flex-wrap gap-2">
                      <motion.button 
                        whileHover={{ scale: 1.03, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSimulateVoiceCommand('Add 50 packs of Parle-G for 10 rupees')}
                        className="text-[10px] bg-indigo-50/75 hover:bg-indigo-100 text-indigo-700 px-3.5 py-2 font-bold flex items-center gap-1.5 rounded-full border border-indigo-200/50 transition-all cursor-pointer"
                      >
                        "Add 50 packs of Parle-G for 10 rupees"
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.03, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSimulateVoiceCommand('Restock 35 Tata Salt for 28')}
                        className="text-[10px] bg-indigo-50/75 hover:bg-indigo-100 text-indigo-700 px-3.5 py-2 font-bold flex items-center gap-1.5 rounded-full border border-indigo-200/50 transition-all cursor-pointer"
                      >
                        "Restock 35 Tata Salt for 28"
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.03, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSimulateVoiceCommand('Maggi noodles packet quantity check 100')}
                        className="text-[10px] bg-indigo-50/75 hover:bg-indigo-100 text-indigo-700 px-3.5 py-2 font-bold flex items-center gap-1.5 rounded-full border border-indigo-200/50 transition-all cursor-pointer"
                      >
                        "Maggi noodles restock 100"
                      </motion.button>
                    </div>
                  </div>

                  {/* Voice Parser Log outputs */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 space-y-2.5 font-mono text-xs max-h-40 overflow-y-auto">
                    <span className="text-[9px] uppercase font-black text-slate-400 tracking-widest block">Live Parse Console:</span>
                    {voiceLog.map((log, i) => (
                      <div key={i} className="border-b border-slate-850 pb-2 last:border-0">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className={`font-black tracking-wide ${
                            log.status === 'success' ? 'text-[#10B981]' :
                            log.status === 'error' ? 'text-red-400' : 'text-sky-400'
                          }`}>[{log.status.toUpperCase()}]</span>
                          <span className="text-slate-550 text-slate-500 font-sans font-medium text-[9px]">{log.time}</span>
                        </div>
                        <p className="text-slate-200 text-[11px] mt-1 italic">"{log.text}"</p>
                        {log.parsedData && (
                          <div className="mt-1.5 flex flex-wrap gap-4 text-[9.5px] text-[#10B981] font-bold">
                            <span className="bg-[#10B981]/10 px-2 py-0.5 rounded-md border border-[#10B981]/15">✓ Match: {log.parsedData.item}</span>
                            <span className="bg-[#10B981]/10 px-2 py-0.5 rounded-md border border-[#10B981]/15">Qty: +{log.parsedData.quantity}</span>
                            <span className="bg-[#10B981]/10 px-2 py-0.5 rounded-md border border-[#10B981]/15">Rate: ₹{log.parsedData.price}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                </div>

                {/* Real-Time Live Inventory view */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-4 smooth-shadow">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3.5">
                    <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">Current Shelf Inventory</h3>
                    <span className="text-[10px] bg-[#10B981]/15 font-black px-3 py-1 rounded-full text-slate-800 border border-[#10B981]/10">
                      {stores.find(s => s.id === selectedMerchantStore)?.items.length || 0} Listed Items
                    </span>
                  </div>

                  {/* Stock Grid Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs bg-white">
                      <thead>
                        <tr className="border-b border-slate-100 uppercase font-black text-slate-400 text-[9px] tracking-wider">
                          <th className="py-2">Item Name</th>
                          <th className="py-2 text-center">Category</th>
                          <th className="py-2 text-right">Standard Price</th>
                          <th className="py-2 text-right">Stock Level</th>
                          <th className="py-2 text-right">Interactive Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stores.find(s => s.id === selectedMerchantStore)?.items.map(p => {
                          const activeFlash = flashSales.find(fs => fs.productId === p.id && fs.storeId === selectedMerchantStore);
                          return (
                            <tr key={p.id} className="border-b last:border-0 border-slate-50 hover:bg-slate-50/50">
                              <td className="py-3 font-semibold text-slate-900">
                                <div className="flex items-center gap-1.5">
                                  <span>{p.name}</span>
                                  {activeFlash && (
                                    <span className="bg-amber-100 text-amber-800 font-sans text-[8px] font-bold px-1 uppercase tracking-wide">
                                      ⚡ Sale Active
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="py-3 text-center text-slate-500">{p.category}</td>
                              <td className="py-3 text-right">
                                {activeFlash ? (
                                  <div className="flex flex-col items-end">
                                    <span className="text-slate-400 line-through text-[10px]">₹{p.price}</span>
                                    <span className="text-[#10B981] font-bold">₹{activeFlash.promoPrice}</span>
                                  </div>
                                ) : (
                                  <span className="font-semibold text-slate-800">₹{p.price}</span>
                                )}
                              </td>
                              <td className="py-3 text-right font-medium">
                                <span className={`px-2 py-0.5 font-mono ${p.stock <= 10 ? 'bg-amber-100 text-amber-800' : 'text-slate-800 bg-slate-100'}`}>
                                  {p.stock} units
                                </span>
                              </td>
                              <td className="py-3 text-right space-x-1.5">
                                <button 
                                  onClick={() => {
                                    setStores(prev => prev.map(s => {
                                      if (s.id === selectedMerchantStore) {
                                        return {
                                          ...s,
                                          items: s.items.map(item => item.id === p.id ? { ...item, stock: item.stock + 10 } : item)
                                        };
                                      }
                                      return s;
                                    }));
                                    addToast(`Restocked +10 units of ${p.name}!`, "success");
                                  }}
                                  className="text-[9px] uppercase font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-1 hover:bg-[#10B981] hover:text-white transition"
                                >
                                  +10 Quick
                                </button>
                                <button 
                                  onClick={() => {
                                    setStores(prev => prev.map(s => {
                                      if (s.id === selectedMerchantStore) {
                                        return {
                                          ...s,
                                          items: s.items.map(item => item.id === p.id ? { ...item, stock: Math.max(0, item.stock - 5) } : item)
                                        };
                                      }
                                      return s;
                                    }));
                                    addToast(`Simulated custom batch sale of -5. Stock updated.`, "info");
                                  }}
                                  className="text-[9px] uppercase font-bold text-red-600 bg-red-100/50 px-2 py-1 hover:bg-red-500 hover:text-white transition"
                                >
                                  -5 Sell
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                </div>

              </div>

              {/* RIGHT COLUMN: Flash Sales, Local Announce, LEDGER REMINDER */}
              <div className="lg:col-span-5 space-y-8">
                
                {/* 3 Second Instant Flash Discount triggers */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-4 smooth-shadow hover:border-emerald-500/20 transition-all duration-300">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Tag className="w-4.5 h-4.5 text-[#10B981]" />
                    <h2 className="text-sm font-black uppercase text-slate-900 tracking-wider">3-Second Flash Sale Driver</h2>
                  </div>

                  <p className="text-xs text-slate-500 italic leading-relaxed">
                    Configure a temporary pricing reduction. Nearby homeowners will see a live countdown clock next to this product with an alert push update.
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] uppercase font-black text-slate-400 block mb-1 tracking-wide">Select Item to Promote</label>
                      <select 
                        value={selectedProductForFlash}
                        onChange={(e) => setSelectedProductForFlash(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-150 px-3.5 py-2.5 text-xs text-slate-830 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 focus:bg-white"
                      >
                        {stores.find(s => s.id === selectedMerchantStore)?.items.map(pi => (
                          <option key={pi.id} value={pi.id}>{pi.name} (₹{pi.price})</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase font-black text-slate-400 block mb-1 tracking-wide">Discount Amt (%)</label>
                        <input 
                          type="number"
                          value={flashDiscountInput}
                          onChange={(e) => setFlashDiscountInput(Number(e.target.value))}
                          min={5}
                          max={75}
                          className="w-full bg-slate-50 border border-slate-150 px-3.5 py-2 text-xs text-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 focus:bg-white"
                        />
                      </div>
                      <div className="flex items-end">
                        <motion.button 
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleLaunchFlashSale}
                          className="w-full bg-slate-900 hover:bg-[#10B981] hover:text-slate-950 font-extrabold text-[11px] uppercase tracking-wider py-2.5 rounded-xl text-white transition duration-200 shadow-md cursor-pointer"
                        >
                          Launch Offer
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {/* Active merchant flash list */}
                  {flashSales.filter(fs => fs.storeId === selectedMerchantStore).length > 0 && (
                    <div className="border border-dashed border-amber-200 bg-amber-50/55 p-3 space-y-2">
                      <span className="text-[9px] uppercase font-bold text-amber-800 tracking-wider block">Running Flash Promotions:</span>
                      {flashSales.filter(fs => fs.storeId === selectedMerchantStore).map(fs => (
                        <div key={fs.id} className="flex justify-between items-center text-xs">
                          <div>
                            <span className="font-bold text-slate-900">{fs.productName}</span>
                            <span className="text-slate-500 block text-[10px]">{fs.discountPercent}% OFF • Now ₹{fs.promoPrice} (was ₹{fs.oldPrice})</span>
                          </div>
                          <span className="font-mono text-[10px] bg-slate-800 text-white px-2 py-0.5 font-bold">
                            ⏱ {Math.floor(fs.secondsRemaining / 60)}m {fs.secondsRemaining % 60}s
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                </div>

                {/* Local Event Poster Widget */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-4 smooth-shadow hover:border-emerald-500/20 transition-all duration-300">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Calendar className="w-4.5 h-4.5 text-[#10B981]" />
                    <h2 className="text-sm font-black uppercase text-slate-900 tracking-wider">Post Local Neighborhood Event</h2>
                  </div>

                  <form onSubmit={handleCreateAnnouncement} className="space-y-3.5">
                    <div>
                      <label className="text-[10px] uppercase font-black text-slate-400 block mb-1 tracking-wide">Event Title</label>
                      <input 
                        type="text"
                        placeholder="e.g. Free Home Delivery Weekend bazaar"
                        value={newEventTitle}
                        onChange={(e) => setNewEventTitle(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-150 px-3.5 py-2.5 text-xs text-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 transition-all focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-black text-slate-400 block mb-1 tracking-wide">Description / Incentives</label>
                      <textarea 
                        rows={2}
                        placeholder="State timing, address specifics, and free gift rewards details..."
                        value={newEventDesc}
                        onChange={(e) => setNewEventDesc(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-150 px-3.5 py-2.5 text-xs text-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 transition-all focus:bg-white"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase font-black text-slate-400 block mb-1 tracking-wide">Discount Tag (%)</label>
                        <input 
                          type="number"
                          value={newEventDiscount}
                          onChange={(e) => setNewEventDiscount(Number(e.target.value))}
                          className="w-full bg-slate-50 border border-slate-150 px-3.5 py-2 text-xs text-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 transition-all focus:bg-white"
                        />
                      </div>
                      <div className="flex items-end">
                        <motion.button 
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full bg-slate-900 hover:bg-slate-850 text-white font-extrabold text-xs uppercase tracking-wider py-2.5 rounded-xl transition cursor-pointer shadow-md"
                        >
                          Post Event
                        </motion.button>
                      </div>
                    </div>
                  </form>
                </div>

                {/* Digital Khata Trust ledger with SMS dispatch */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-4 smooth-shadow hover:border-emerald-500/10 transition-all duration-300 font-sans">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <BookOpen className="w-4.5 h-4.5 text-[#10B981]" />
                    <h2 className="text-sm font-black uppercase text-slate-900 tracking-wider">Family-Khata Trust Ledger</h2>
                  </div>

                  <div className="space-y-3">
                    {khataRecords.map(kr => (
                      <div key={kr.id} className="border border-slate-100 rounded-2xl p-4 flex flex-col justify-between hover:bg-slate-50/80 transition-all duration-150 relative shadow-xs hover:border-[#10B981]/15 hover:scale-[1.01]">
                        <div className="flex justify-between items-start text-xs">
                          <div>
                            <span className="font-extrabold text-slate-900 uppercase block leading-tight">{kr.familyName}</span>
                            <span className="text-[10px] text-slate-400 font-mono tracking-wider">{kr.phone}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] text-slate-400 block font-bold uppercase">Due Amount</span>
                            <span className={`font-mono font-black text-sm block mt-0.5 ${kr.dueAmount > 150 ? 'text-red-500' : 'text-slate-900'}`}>₹{kr.dueAmount}</span>
                          </div>
                        </div>

                        {/* Credit limits mini bar */}
                        <div className="mt-2 text-[10px] flex justify-between text-slate-500 font-medium">
                          <span>Limit: ₹{kr.limit} Max</span>
                          <span>Last Active: {kr.lastActive}</span>
                        </div>

                        {/* Micro CTA payment nudge */}
                        {kr.dueAmount > 0 && (
                          <div className="mt-3.5 pt-2 border-t border-dashed border-slate-100 flex items-center justify-between gap-2.5">
                            <span className="text-[9px] text-slate-400 font-semibold">WhatsApp configured</span>
                            <button 
                              onClick={() => handleTriggerKhataReminder(kr)}
                              className="px-3.5 py-1.5 bg-slate-950 text-white font-black uppercase text-[8px] tracking-widest rounded-xl hover:bg-[#10B981] hover:text-slate-950 transition duration-150 cursor-pointer shadow-xs"
                            >
                              📞 Nudge Reminder
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Referral module inside checkout */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-4 smooth-shadow hover:border-emerald-500/10 transition-all duration-300 font-sans">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Gift className="w-4.5 h-4.5 text-[#10B981]" />
                    <h2 className="text-sm font-black uppercase text-slate-900 tracking-wider">Referral & Fee Reductions</h2>
                  </div>
                  
                  <div className="text-xs text-slate-500 leading-relaxed">
                    Refer local shops or neighboring families. Once they compile their first UPI checkout, your fee drops to <span className="font-bold text-[#10B981]">0% flat!</span>
                  </div>

                  <form onSubmit={handleAddReferral} className="space-y-2.5 pt-1">
                    <div className="grid grid-cols-2 gap-2">
                      <input 
                        type="text"
                        placeholder="Invite Name"
                        value={newReferralName}
                        onChange={(e) => setNewReferralName(e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 transition"
                        required
                      />
                      <select 
                        value={newReferralType}
                        onChange={(e) => setNewReferralType(e.target.value as any)}
                        className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 font-bold focus:outline-none transition cursor-pointer"
                      >
                        <option value="Family">Family Member</option>
                        <option value="Store">Neighbor Store</option>
                      </select>
                    </div>
                    <button 
                      type="submit"
                      className="w-full py-2.5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-[#10B981] hover:text-slate-950 transition cursor-pointer shadow-sm"
                    >
                      Issue invitation code
                    </button>
                  </form>

                  {/* Active referrals list */}
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider block">Invite Standings:</span>
                    {referrals.map((ref, idx) => (
                      <div key={idx} className="flex justify-between text-[11px] border-b pb-1">
                        <span className="font-medium text-slate-650">{ref.name} ({ref.type})</span>
                        <span className="text-[10px] text-[#10B981] font-black">{ref.reward}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Assistant Sandbox Helper */}
                <AICopilotWidget 
                  role="shopkeeper" 
                  stores={stores} 
                  flashSales={flashSales} 
                  khataRecords={khataRecords} 
                  onAddToast={addToast} 
                />

              </div>
            </div>
            
          </motion.div>
        )}

        {/* WORKSPACE SHADOW 2: RESIDENT FAMILY HUB PORTAL & NEIGHBORHOOD MAP */}
        {activeTab === 'family' && (
          <motion.div
            key="family"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="max-w-7xl mx-auto px-4 sm:px-8 py-8"
          >
             {/* Interactive Onboarding Prompt Banner for Families */}
            <div className="mb-6 bg-gradient-to-r from-[#0F172A] to-indigo-950 text-white p-6 rounded-3xl border-l-4 border-teal-400 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 smooth-shadow relative overflow-hidden">
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-1.5 bg-teal-500/10 px-2.5 py-1 rounded-full w-fit border border-teal-500/10">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
                  <span className="text-[9px] uppercase font-black tracking-widest text-teal-300">Neighborhood Digital Circle</span>
                </div>
                <h3 className="text-base font-black uppercase tracking-tight mt-1.5">Setup your family profile & map linking</h3>
                <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                  Connect your family to physical neighborhood retailers! Complete a quick 3-step walkthrough to register your household representative details, select a primary supplier, establish initial Khata relations levels, and generate identification tokens.
                </p>
              </div>
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setOnboardingRole('family');
                  setOnboardingStep(1);
                  setShowOnboarding(true);
                  addToast("Starting Family Hub Onboarding Tour", "info");
                }}
                className="py-3 px-6 bg-teal-500 hover:bg-teal-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer whitespace-nowrap shadow-md shadow-teal-500/15"
              >
                Assemble Household
              </motion.button>
            </div>
            
            {/* Resident Header */}
            <div className="bg-white/80 backdrop-blur-md border border-slate-200/50 p-6 rounded-3xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 smooth-shadow">
              <div>
                <span className="text-[10px] uppercase font-black text-[#10B981] tracking-widest block mb-1.5">Dynamic Stock & Interactive Maps</span>
                <h1 className="text-2xl font-black text-slate-900 uppercase font-sans">Family Hub Discovery</h1>
                <p className="text-xs text-slate-500 mt-1">Locate neighborhood merchants, check exact item stock, view timed flash offers, and check out securely.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="bg-slate-50 border border-slate-200/80 px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                  <span className="text-slate-500 font-bold text-xs font-sans">Family Token:</span>
                  <span className="font-mono font-black text-xs text-slate-900 uppercase tracking-wider">{familyCode}</span>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGenerateCode}
                  disabled={isGeneratingCode}
                  className="px-4 py-2.5 bg-slate-900 hover:bg-slate-850 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-xl transition cursor-pointer shadow-md"
                >
                  {isGeneratingCode ? 'Securing...' : '🔄 Rotate Code'}
                </motion.button>
              </div>
            </div>

            {/* Hub body layout split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Grid: Store Map selection & Search catalog */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* Search Bar */}
                <div className="bg-white border border-slate-200 p-4 rounded-3xl smooth-shadow flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <input 
                      type="text"
                      placeholder="Search items instantly e.g. Parle-G, Atta, Paneer, Salt..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-3 text-xs text-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 focus:bg-white focus:border-[#10B981] transition-all"
                    />
                  </div>
                </div>

                {/* INTERACTIVE NEIGHBORHOOD MAP CONTAINER */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-4 smooth-shadow hover:border-emerald-500/20 transition-all duration-300">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4.5 h-4.5 text-[#10B981]" />
                      <h2 className="text-sm font-black uppercase tracking-wider text-slate-950 font-sans">Interactive Store Navigator</h2>
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 bg-slate-50 px-2.5 py-1 border border-slate-150 rounded-full">
                      Grid size: 1.5 sq km
                    </span>
                  </div>

                  {/* Built SVG interactive neighborhood vector map */}
                  <div className="relative bg-[#0F172A] aspect-[21/9] border border-slate-800 rounded-2xl flex items-center justify-center overflow-hidden smooth-shadow">
                    {/* Simulated Map Coordinates Grid styling */}
                    <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#10B981_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none"></div>

                    {/* Neighborhood Roads representations */}
                    <div className="absolute left-1/3 inset-y-0 w-3 bg-slate-800 transform -skew-x-12 opacity-80" />
                    <div className="absolute top-1/2 inset-x-0 h-3 bg-slate-800 opacity-80" />
                    
                    {/* Interactive Store Pins */}
                    {stores.map(store => {
                      const isActive = selectedTargetStore === store.id;
                      const hasActiveOffers = flashSales.some(fs => fs.storeId === store.id);
                      return (
                        <button
                          key={store.id}
                          onClick={() => {
                            setSelectedTargetStore(store.id);
                            addToast(`Focusing store: ${store.name}`, "info");
                          }}
                          style={{ left: `${store.coordinates.x}%`, top: `${store.coordinates.y}%` }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 group transition-all duration-200 z-10"
                        >
                          <div className={`flex flex-col items-center gap-1`}>
                            {/* Marker Icon */}
                            <div className={`p-2.5 shadow-md relative transition-transform rounded-full border ${
                              isActive ? 'bg-[#10B981] text-white scale-115 shadow-[#10B981]/25 ring-4 ring-[#10B981]/20 border-emerald-450' : 'bg-white text-slate-900 hover:bg-slate-100 border-slate-200/80 hover:scale-105'
                            }`}>
                              <Store className="w-4 h-4" />
                              
                              {/* Highlight offering indicator flash dot */}
                              {hasActiveOffers && (
                                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 border border-white rounded-full animate-ping" />
                              )}
                            </div>

                            {/* Popup tooltip text */}
                            <div className={`px-2.5 py-1 bg-slate-950 text-white font-sans text-[9px] font-bold uppercase tracking-wider block transition rounded-lg shadow-lg ${
                              isActive ? 'opacity-100 visible' : 'opacity-0 scale-95 group-hover:opacity-100 group-hover:visible'
                            }`}>
                              {store.name.split(' ')[0]}
                            </div>
                          </div>
                        </button>
                      );
                    })}

                    <div className="absolute bottom-2 left-2 text-[8.5px] font-mono font-bold text-teal-400 bg-slate-950/85 px-2.5 py-1 rounded-md tracking-wider border border-slate-800">
                      🔴 MAP INDICATORS DENOTE LIVE INSTANT OFFERS
                    </div>
                  </div>

                  {/* Selected Store overview sheet */}
                  {stores.find(s => s.id === selectedTargetStore) && (
                    <div className="bg-slate-50/80 border border-slate-250/50 p-5 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-4 items-center shadow-inner">
                      <div className="md:col-span-8 space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-black text-slate-950 uppercase font-sans">{stores.find(s => s.id === selectedTargetStore)?.name}</h3>
                          <span className="text-[10px] bg-slate-200 border border-slate-300 px-2.5 py-0.5 font-mono font-black text-slate-700 rounded-full">{stores.find(s => s.id === selectedTargetStore)?.distance}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                          Opening Timings: <span className="font-bold">{stores.find(s => s.id === selectedTargetStore)?.openTime} — {stores.find(s => s.id === selectedTargetStore)?.closeTime}</span>
                        </p>
                        <div className="flex gap-4 text-xs font-bold text-[#10B981]">
                          <span>★ {stores.find(s => s.id === selectedTargetStore)?.rating} Stars</span>
                          <span className="text-slate-800">Flat {stores.find(s => s.id === selectedTargetStore)?.discount}% UPI Settlement Discount on overall checkout basket!</span>
                        </div>
                      </div>
                      <div className="md:col-span-4 justify-self-stretch md:justify-self-end w-full">
                        <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1 text-center md:text-right tracking-wide">Interactive actions</span>
                        <motion.button 
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => addToast("Store set as active target!", "success")}
                          className="w-full text-center py-2.5 px-4 bg-slate-900 hover:bg-slate-850 text-white font-extrabold text-[#10B981] text-xs uppercase tracking-wider rounded-xl shadow-md cursor-pointer"
                        >
                          Focus Catalog
                        </motion.button>
                      </div>
                    </div>
                  )}

                </div>

                {/* PRODUCT LISTINGS BY STORE */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-4 smooth-shadow hover:border-emerald-500/20 transition-all duration-300">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-black uppercase tracking-wider text-slate-950 font-sans">Active Catalog for {stores.find(s => s.id === selectedTargetStore)?.name}</h3>
                    <span className="text-xs text-slate-500 font-bold block">
                      Showing matching neighborhood stock
                    </span>
                  </div>

                  {/* Direct search match result highlight */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {stores.find(s => s.id === selectedTargetStore)?.items
                      .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map(p => {
                        const activeFlash = flashSales.find(fs => fs.productId === p.id && fs.storeId === selectedTargetStore);
                        const isLowStock = p.stock <= 5;
                        return (
                          <div key={p.id} className="border border-slate-200/80 p-4 rounded-2xl smooth-shadow bg-white flex flex-col justify-between hover:border-[#10B981] hover:shadow-lg transition-all duration-300">
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-start gap-2">
                                <span className="font-extrabold text-xs text-slate-900 block">{p.name}</span>
                                {activeFlash && (
                                  <span className="bg-[#EF4444] text-white font-sans font-black text-[9px] px-2.5 py-0.5 uppercase tracking-widest rounded-full shadow-sm">
                                    {activeFlash.discountPercent}% OFF
                                  </span>
                                )}
                              </div>
                              <span className="text-[9px] text-slate-400 block uppercase font-black tracking-wider">{p.category}</span>
                            </div>

                            <div className="flex items-end justify-between mt-3">
                              <div>
                                <span className="text-[10px] text-slate-400 block tracking-wide">Unit Price</span>
                                {activeFlash ? (
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-slate-400 line-through text-[11px]">₹{p.price}</span>
                                    <span className="text-[#10B981] font-black text-sm">₹{activeFlash.promoPrice}</span>
                                  </div>
                                ) : (
                                  <span className="text-slate-900 font-black text-sm">₹{p.price}</span>
                                )}
                              </div>

                              <div className="text-right">
                                <span className={`text-[9px] font-black block mb-1 uppercase ${isLowStock ? 'text-amber-600' : 'text-slate-400'}`}>
                                  {isLowStock ? '🚨 Only ' + p.stock + ' left' : p.stock + ' in Stock'}
                                </span>
                                <motion.button 
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => handleAddToCart(p)}
                                  className="px-3.5 py-2 bg-[#10B981] text-[#0F172A] hover:bg-slate-900 hover:text-white font-black text-[9px] uppercase tracking-widest transition rounded-lg cursor-pointer"
                                >
                                  Basket +
                                </motion.button>
                              </div>
                            </div>

                            {activeFlash && (
                              <div className="bg-red-50 p-2 rounded-xl mt-3 border border-red-100 text-[10px] font-black text-red-700 text-center uppercase tracking-widest animate-pulse">
                                ⏱ FLASH Countdown: {Math.floor(activeFlash.secondsRemaining / 60)}m {activeFlash.secondsRemaining % 60}s remaining!
                              </div>
                            )}

                          </div>
                        );
                    })}
                  </div>

                </div>

              </div>

              {/* Right Grid: Checkout Drawer Cart & Neighbor news feed */}
              <div className="lg:col-span-4 space-y-8">
                
                {/* Checkout selection checkout basket */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-4 smooth-shadow hover:border-emerald-500/10 transition-all duration-300">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="w-4.5 h-4.5 text-[#10B981]" />
                      <h3 className="text-sm font-black uppercase tracking-wider text-slate-950 font-sans">Neighborhood Basket</h3>
                    </div>
                    <span className="text-xs text-slate-500 font-mono font-bold block">
                      [{cart.length} lines]
                    </span>
                  </div>

                  {cart.length === 0 ? (
                    <div className="text-center py-8 space-y-2 text-slate-400">
                      <ShoppingBag className="w-8 h-8 text-slate-200 mx-auto" />
                      <p className="text-xs">Your purchase basket is currently empty. Add products from store listing.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Products list lines */}
                      <div className="space-y-3.5 max-h-56 overflow-y-auto pr-1">
                        {cart.map(item => (
                          <div key={item.productId} className="flex justify-between items-center text-xs text-slate-800 border-b border-slate-100 pb-2">
                            <div>
                              <span className="font-extrabold text-slate-900 block">{item.name}</span>
                              <span className="text-slate-500">₹{item.price} each</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <motion.button 
                                whileHover={{ scale: 1.15 }}
                                whileTap={{ scale: 0.85 }}
                                onClick={() => handleUpdateCartQuantity(item.productId, -1)}
                                className="w-5.5 h-5.5 bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold rounded-full transition cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </motion.button>
                              <span className="font-mono font-black px-1 text-slate-800">{item.quantity}</span>
                              <motion.button 
                                whileHover={{ scale: 1.15 }}
                                whileTap={{ scale: 0.85 }}
                                onClick={() => handleUpdateCartQuantity(item.productId, 1)}
                                className="w-5.5 h-5.5 bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold rounded-full transition cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </motion.button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Calculations */}
                      <div className="bg-slate-50 p-4 space-y-2.5 font-mono text-[11px] border border-slate-200/85 rounded-2xl shadow-inner">
                        <div className="flex justify-between text-slate-500">
                          <span>Subtotal:</span>
                          <span>₹{calculateCartTotal().subtotal}</span>
                        </div>
                        <div className="flex justify-between text-[#10B981] font-bold">
                          <span>Store discount:</span>
                          <span>-₹{calculateCartTotal().discount} ({stores.find(s => s.id === selectedTargetStore)?.discount}%)</span>
                        </div>
                        <div className="border-t border-dashed border-slate-200 pt-2 flex justify-between font-bold text-slate-900 text-xs">
                          <span>Net Payable:</span>
                          <span>₹{calculateCartTotal().total}</span>
                        </div>
                      </div>

                      {/* Launch secure UPI triggers */}
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setCheckoutStep('select');
                          setShowCheckoutModal(true);
                        }}
                        className="w-full text-center py-3 bg-slate-900 hover:bg-[#10B981] hover:text-slate-950 text-white font-extrabold text-xs uppercase tracking-widest transition duration-150 flex items-center justify-center gap-2 rounded-xl shadow-md cursor-pointer"
                      >
                        <CreditCard className="w-4 h-4 text-[#10B981]" />
                        Simulate Secure UPI Settlement
                      </motion.button>
                    </div>
                  )}

                </div>

                {/* Local events & announcements Feed */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-3xl space-y-4 smooth-shadow hover:border-emerald-500/10 transition-all duration-300">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Calendar className="w-4.5 h-4.5 text-[#10B981]" />
                    <h2 className="text-sm font-black uppercase tracking-wider text-slate-950 font-sans">Neighborhood Board</h2>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Stay matching with events, fresh vendor produce shipments, and local festive carnivals.
                  </p>

                  <div className="space-y-4">
                    {events.map((evt, idx) => (
                      <div key={evt.id || idx} className="border border-slate-200/60 p-4 rounded-2xl bg-slate-50/50 hover:bg-emerald-50/25 transition-all duration-200 hover:scale-[1.01]">
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-black text-xs uppercase text-slate-900 block leading-tight">{evt.title}</span>
                          <span className="bg-emerald-500/10 text-emerald-800 font-black text-[9px] tracking-widest px-2.5 py-1 uppercase rounded-full border border-emerald-500/10 whitespace-nowrap">
                            {evt.discountAmount}% Savings
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed mt-1">{evt.description}</p>
                        <div className="text-[10px] flex justify-between text-slate-400 font-bold mt-2 pt-2 border-t border-slate-100">
                          <span>Organized by: {evt.storeName}</span>
                          <span className="text-[#10B981] font-mono">{evt.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

                {/* AI Assistant Family Shopping Companion */}
                <AICopilotWidget 
                  role="family" 
                  stores={stores} 
                  flashSales={flashSales} 
                  khataRecords={khataRecords} 
                  onAddToast={addToast} 
                />

              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
      </main>

      {/* FOOTER ACQUISITION BAR */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 LocalSync Ecosystems Inc. Registered India RBI Fintech Sandbox.</p>
          <div className="flex gap-6 uppercase font-bold text-[10px] tracking-wider">
            <a href="#" className="hover:text-slate-900">Privacy Protocols</a>
            <a href="#" className="hover:text-slate-900">Merchant Disclosures</a>
            <a href="#" className="hover:text-slate-900 font-mono tracking-tighter">APP_URL: {process.env.APP_URL || 'https://localsync.network'}</a>
          </div>
        </div>
      </footer>

      {/* SECURE PAYMENT CHECKOUT PROCESSING MODAL */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white max-w-sm w-full p-6 border border-slate-200 relative">
            <button 
              onClick={() => setShowCheckoutModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 font-bold"
            >
              ✕
            </button>

            {checkoutStep === 'select' && (
              <div className="space-y-4">
                <div className="text-center pb-2 border-b">
                  <ShieldCheck className="w-8 h-8 text-[#10B981] mx-auto mb-1.5" />
                  <h3 className="text-base font-black uppercase text-slate-900">Instant UPI Express Gateway</h3>
                  <p className="text-[10px] text-slate-500">NPCI Unified Payments Secure Protocol</p>
                </div>

                <div className="space-y-2">
                  <p className="text-[9px] uppercase font-bold tracking-wider text-slate-400">Total payable calculation:</p>
                  <div className="bg-slate-50 p-2.5 font-mono text-xs flex justify-between font-bold text-slate-800">
                    <span>Payable amount:</span>
                    <span>₹{calculateCartTotal().total}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[9px] uppercase font-bold tracking-wider text-slate-400">Choose TPA / Banking App:</p>
                  <div className="grid grid-cols-1 gap-2">
                    <button 
                      onClick={() => setSelectedUpiProvider('gpay')}
                      className={`p-2.5 border text-left text-xs font-bold flex items-center justify-between ${selectedUpiProvider === 'gpay' ? 'border-[#10B981] bg-emerald-50/30' : 'border-slate-200 hover:bg-slate-50'}`}
                    >
                      <span>Google Pay (GPay)</span>
                      <span className="text-[8px] font-bold text-slate-400 tracking-widest">AUTO_LINK</span>
                    </button>
                    <button 
                      onClick={() => setSelectedUpiProvider('phonepe')}
                      className={`p-2.5 border text-left text-xs font-bold flex items-center justify-between ${selectedUpiProvider === 'phonepe' ? 'border-[#10B981] bg-emerald-50/30' : 'border-slate-200 hover:bg-slate-50'}`}
                    >
                      <span>PhonePe API Express</span>
                      <span className="text-[8px] font-bold text-slate-400 tracking-widest">NATIVE</span>
                    </button>
                    <button 
                      onClick={() => setSelectedUpiProvider('bhim')}
                      className={`p-2.5 border text-left text-xs font-bold flex items-center justify-between ${selectedUpiProvider === 'bhim' ? 'border-[#10B981] bg-emerald-50/30' : 'border-slate-200 hover:bg-slate-50'}`}
                    >
                      <span>BHIM UPI 2.0</span>
                      <span className="text-[8px] font-bold text-slate-400 tracking-widest">NPCI_GOV</span>
                    </button>
                  </div>
                </div>

                <button 
                  onClick={handleProcessPayment}
                  className="w-full py-3 bg-[#10B981] hover:bg-emerald-600 text-white font-extrabold uppercase tracking-widest text-xs transition mt-2"
                >
                  Pay ₹{calculateCartTotal().total} Securely
                </button>
              </div>
            )}

            {checkoutStep === 'processing' && (
              <div className="text-center py-10 space-y-4">
                <div className="w-10 h-10 border-4 border-[#10B981] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Validating UPI Handshake</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">Please do not refresh nor close the workspace context window. Request settled securely with local node.</p>
              </div>
            )}

            {checkoutStep === 'done' && (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 bg-emerald-100 text-[#10B981] rounded-full flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <div>
                  <h3 className="text-base font-black uppercase text-slate-900">Transaction Settled Successfully</h3>
                  <p className="text-xs text-slate-500 mt-1">Receipt reference registered on digital block registry.</p>
                </div>

                <div className="bg-slate-50 p-3 text-[11px] font-mono border space-y-1.5 max-w-xs mx-auto">
                  <div className="flex justify-between">
                    <span>Vendor:</span>
                    <span className="font-bold text-slate-900">{stores.find(s => s.id === selectedTargetStore)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Reference:</span>
                    <span className="font-bold text-slate-900 select-none">TXN-041928-{Math.floor(Math.random() * 90000)}</span>
                  </div>
                  <div className="flex justify-between text-[#10B981] font-bold">
                    <span>Status:</span>
                    <span>SUCCESS (0% FEE)</span>
                  </div>
                </div>

                <button 
                  onClick={() => setShowCheckoutModal(false)}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition rounded-xl"
                >
                  Return to Discovery
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ONBOARDING FLOW MODAL */}
      {showOnboarding && (
        <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white max-w-2xl w-full border border-slate-200 shadow-2xl rounded-3xl relative flex flex-col max-h-[95vh] overflow-hidden">
            
            {/* Modal Close Button */}
            <button 
              onClick={() => {
                setShowOnboarding(false);
                addToast("Onboarding tour was minimized.", "info");
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 font-extrabold w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm transition z-10"
            >
              ✕
            </button>

            {/* Hero Header */}
            <div className="p-6 bg-slate-900 text-white border-b border-slate-800 text-left">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#10B981]" />
                <span className="text-[9px] tracking-wider font-extrabold uppercase bg-emerald-500/10 text-[#10B981] px-2 py-0.5 border border-emerald-500/20">
                  LocalSync Ecosystem Tour
                </span>
              </div>
              <h3 className="text-xl font-black uppercase mt-2">
                {onboardingRole === 'shopkeeper' ? 'Shopkeeper Onboarding Wizard' : 'Resident Family Onboarding Wizard'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {onboardingRole === 'shopkeeper' 
                  ? 'Launch your physical business onto the interactive neighborhood map network' 
                  : 'Join your block ledger and link your household account to local offline retailers'}
              </p>

              {/* Progress Timeline */}
              <div className="mt-6 grid grid-cols-3 gap-2">
                {[1, 2, 3].map((step) => {
                  const isActive = onboardingStep === step;
                  const isCompleted = onboardingStep > step;
                  let stepLabel = '';
                  if (onboardingRole === 'shopkeeper') {
                    if (step === 1) stepLabel = '1. Storefront';
                    else if (step === 2) stepLabel = '2. Inventory';
                    else stepLabel = '3. Payments';
                  } else {
                    if (step === 1) stepLabel = '1. Profile';
                    else if (step === 2) stepLabel = '2. Connect';
                    else stepLabel = '3. Trust Credit';
                  }

                  return (
                    <div key={step} className="space-y-2">
                      <div className={`h-1.5 transition duration-305 ${
                        isActive ? 'bg-[#10B981]' : isCompleted ? 'bg-emerald-600' : 'bg-slate-700'
                      }`} />
                      <span className={`text-[10px] font-bold uppercase block ${
                        isActive ? 'text-white' : isCompleted ? 'text-slate-300 font-medium' : 'text-slate-500 font-medium'
                      }`}>
                        {stepLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Content Body scrollable */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs text-left">

              {/* Shopkeeper Step 1 */}
              {onboardingRole === 'shopkeeper' && onboardingStep === 1 && (
                <div className="space-y-4">
                  <div className="bg-emerald-50 border border-emerald-100 p-4 text-emerald-800 space-y-1">
                    <span className="font-extrabold uppercase text-[10px] tracking-wide block">Step 1: Digitalize Physical Location</span>
                    <p className="text-[11px] leading-relaxed">
                      Provide basic shop metadata. This creates an immediate visual digital pin on the residents' interactive neighborhood navigator maps.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-wider text-slate-505 block mb-1">Digital Storefront Name</label>
                      <input 
                        type="text"
                        value={onboardStoreName}
                        onChange={(e) => setOnboardStoreName(e.target.value)}
                        placeholder="e.g. Balaji Groceries & Sweet House"
                        className="w-full bg-slate-50 border border-slate-200 px-3 py-2.5 text-xs text-slate-800 rounded-none focus:outline-none focus:border-[#10B981] font-bold"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-1">Opening Time</label>
                        <select 
                          value={onboardOpenTime}
                          onChange={(e) => setOnboardOpenTime(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-800"
                        >
                          <option value="06:00 AM">06:00 AM</option>
                          <option value="07:00 AM">07:00 AM</option>
                          <option value="08:00 AM">08:00 AM</option>
                          <option value="09:00 AM">09:00 AM</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-1">Closing Time</label>
                        <select 
                          value={onboardCloseTime}
                          onChange={(e) => setOnboardCloseTime(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-800"
                        >
                          <option value="08:00 PM">08:00 PM</option>
                          <option value="09:00 PM">09:00 PM</option>
                          <option value="09:30 PM">09:30 PM</option>
                          <option value="10:00 PM">10:00 PM</option>
                          <option value="11:00 PM">11:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-505 block mb-1">Initial App discount (%)</label>
                        <input 
                          type="number"
                          value={onboardDiscount}
                          onChange={(e) => setOnboardDiscount(Number(e.target.value))}
                          min={0}
                          max={50}
                          className="w-full bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-800 font-bold"
                        />
                        <p className="text-[9px] text-slate-400 mt-1">Given to neighbors who check out via our app.</p>
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-1">Physical distance estimate</label>
                        <div className="bg-slate-100 p-2.5 font-mono text-[10px] text-slate-600 flex items-center justify-between border">
                          <span>Generated randomly:</span>
                          <span className="font-bold text-slate-955">~380m center-radius</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Shopkeeper Step 2 */}
              {onboardingRole === 'shopkeeper' && onboardingStep === 2 && (
                <div className="space-y-4">
                  <div className="bg-emerald-50 border border-emerald-100 p-4 text-emerald-800 space-y-1">
                    <span className="font-extrabold uppercase text-[10px] tracking-wide block">Step 2: Add Initial Shelf Stocking</span>
                    <p className="text-[11px] leading-relaxed">
                      Add products so nearby shoppers can search for availability. Add custom items or click our quick neighborhood grocery presets to populate instantly.
                    </p>
                  </div>

                  {/* Quick Presets */}
                  <div className="space-y-1.5 text-left">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider">Quick Populating Presets (1-Click Add):</span>
                    <div className="flex flex-wrap gap-2">
                      <button 
                        type="button"
                        onClick={() => {
                          setOnboardInventoryItems(prev => [
                            ...prev,
                            { name: "Tata Salt Iodized 1kg", price: 28, stock: 40, category: "Staples" }
                          ]);
                          addToast("Added Tata Salt!", "success");
                        }}
                        className="text-[9px] font-bold bg-slate-100 hover:bg-[#10B981]/15 text-slate-700 hover:text-slate-900 border px-2.5 py-1.5"
                      >
                        + Tata Salt (₹28)
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          setOnboardInventoryItems(prev => [
                            ...prev,
                            { name: "Britannia Marie Gold Biscuit", price: 30, stock: 50, category: "Biscuits" }
                          ]);
                          addToast("Added Biscuits!", "success");
                        }}
                        className="text-[9px] font-bold bg-slate-100 hover:bg-[#10B981]/15 text-slate-700 hover:text-slate-900 border px-2.5 py-1.5"
                      >
                        + Marie Biscuits (₹30)
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          setOnboardInventoryItems(prev => [
                            ...prev,
                            { name: "Maggi 2-Min Noodles (Pack of 12)", price: 168, stock: 15, category: "Instant Foods" }
                          ]);
                          addToast("Added Maggi Bundle!", "success");
                        }}
                        className="text-[9px] font-bold bg-slate-100 hover:bg-[#10B981]/15 text-slate-700 hover:text-slate-900 border px-2.5 py-1.5"
                      >
                        + Maggi Box (₹168)
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          setOnboardInventoryItems(prev => [
                            ...prev,
                            { name: "Pasteurized Full Cream Milk 1L", price: 66, stock: 80, category: "Dairy" }
                          ]);
                          addToast("Added Milk Stock!", "success");
                        }}
                        className="text-[9px] font-bold bg-slate-100 hover:bg-[#10B981]/15 text-slate-700 hover:text-slate-900 border px-2.5 py-1.5"
                      >
                        + Milk Packet (₹66)
                      </button>
                    </div>
                  </div>

                  {/* Manual item form */}
                  <div className="border border-slate-100 p-3 bg-slate-50 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                    <div className="md:col-span-5">
                      <label className="text-[9px] uppercase font-bold text-slate-400 block mb-0.5 text-left">Item Name</label>
                      <input 
                        type="text"
                        placeholder="e.g. Catch Turmeric Powder"
                        value={newOnboardName}
                        onChange={(e) => setNewOnboardName(e.target.value)}
                        className="w-full bg-white border border-slate-200 px-2 py-1.5 text-xs text-slate-800 font-medium focus:outline-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[9px] uppercase font-bold text-slate-400 block mb-0.5 text-left">Price (₹)</label>
                      <input 
                        type="number"
                        value={newOnboardPrice}
                        onChange={(e) => setNewOnboardPrice(e.target.value)}
                        placeholder="28"
                        className="w-full bg-white border border-slate-200 px-2 py-1.5 text-xs text-slate-800 font-bold focus:outline-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[9px] uppercase font-bold text-slate-400 block mb-0.5 text-left">Stock</label>
                      <input 
                        type="number"
                        value={newOnboardStock}
                        onChange={(e) => setNewOnboardStock(e.target.value)}
                        placeholder="25"
                        className="w-full bg-white border border-slate-200 px-2 py-1.5 text-xs text-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[9px] uppercase font-bold text-slate-400 block mb-0.5 text-left text-left">Category</label>
                      <select 
                        value={newOnboardCategory}
                        onChange={(e) => setNewOnboardCategory(e.target.value)}
                        className="w-full bg-white border border-slate-200 px-1 py-1.5 text-[11px] text-slate-800 focus:outline-none"
                      >
                        <option value="Staples">Staples</option>
                        <option value="Dairy">Dairy</option>
                        <option value="Biscuits">Biscuits</option>
                        <option value="Spices">Spices</option>
                        <option value="Instant Foods">Instant Foods</option>
                        <option value="Household">Household</option>
                      </select>
                    </div>
                    <div className="md:col-span-1">
                      <button 
                        type="button"
                        onClick={handleAddNewOnboardItem}
                        className="w-full bg-[#10B981] hover:bg-emerald-605 text-white flex items-center justify-center p-2 font-black transition"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* List of current added staging products */}
                  <div className="space-y-1.5 text-left">
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Staging Shelf Items ({onboardInventoryItems.length} added):</span>
                    {onboardInventoryItems.length === 0 ? (
                      <div className="text-center py-4 border border-dashed border-slate-205 text-slate-400 text-[11px]">
                        No products stocked yet. Add manual items above or click a quick preset to begin!
                      </div>
                    ) : (
                      <div className="max-h-36 overflow-y-auto border border-slate-150 text-slate-700 bg-white">
                        <table className="w-full text-left text-[11px]">
                          <thead className="bg-slate-50 uppercase text-[8px] font-black tracking-wider text-slate-405 border-b">
                            <tr>
                              <th className="p-2 col-span-3">Item</th>
                              <th className="p-2">Category</th>
                              <th className="p-2 text-right">Price</th>
                              <th className="p-2 text-right">Stock</th>
                              <th className="p-2 text-center text-red-500">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {onboardInventoryItems.map((item, idx) => (
                              <tr key={idx} className="border-b last:border-0 hover:bg-slate-50">
                                <td className="p-2 font-bold text-slate-905">{item.name}</td>
                                <td className="p-2 text-slate-500">{item.category}</td>
                                <td className="p-2 text-right font-mono">₹{item.price}</td>
                                <td className="p-2 text-right font-mono text-[#10B981] font-bold">{item.stock} u</td>
                                <td className="p-2 text-center">
                                  <button 
                                    type="button"
                                    onClick={() => handleRemoveOnboardItem(idx)}
                                    className="text-red-500 hover:text-red-700 font-extrabold uppercase text-[10px]"
                                  >
                                    ✕
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Shopkeeper Step 3 */}
              {onboardingRole === 'shopkeeper' && onboardingStep === 3 && (
                <div className="space-y-4">
                  <div className="bg-emerald-50 border border-emerald-150 p-4 text-emerald-805 space-y-1">
                    <span className="font-extrabold uppercase text-[10px] tracking-wide block">Step 3: Configure UPI Instant Settlements</span>
                    <p className="text-[11px] leading-relaxed">
                      Connect your existing merchant bank channel account. This enables sandbox users to checkout immediately with zero platform commissions.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    
                    {/* Input Forms */}
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-410 block mb-1">Select UPI Service Provider</label>
                        <select 
                          value={onboardUpiProvider}
                          onChange={(e) => setOnboardUpiProvider(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 p-2.5 text-xs text-slate-800 font-bold"
                        >
                          <option value="bhim">BHIM UPI (NPCI Standard)</option>
                          <option value="gpay">Google Pay for Business</option>
                          <option value="phonepe">PhonePe merchant express</option>
                          <option value="paytm">Paytm Safe Gateway</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Merchant UPI Identity Handle</label>
                        <input 
                          type="text"
                          value={onboardMerchantUpiHandle}
                          onChange={(e) => setOnboardMerchantUpiHandle(e.target.value)}
                          placeholder="e.g. sharmaretail@okaxis"
                          className="w-full bg-slate-50 border border-slate-205 px-3 py-2 text-xs font-mono font-bold text-slate-900 rounded-none focus:outline-none focus:border-[#10B981]"
                        />
                        <p className="text-[9px] text-slate-400 mt-1 text-left">Payments settle directly into linked bank instantly.</p>
                      </div>

                      <div className="bg-slate-50 p-3 border space-y-1.5 text-left">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Security compliance standards:</span>
                        <div className="flex items-center gap-1 text-[9px] text-[#10B981] font-bold">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                          <span>NPCI UPI PSP v2.4 SECURED</span>
                        </div>
                      </div>
                    </div>

                    {/* Dynamic QR code generator visual */}
                    <div className="bg-slate-50 border p-4 flex flex-col items-center justify-center space-y-2.5">
                      <span className="text-[9px] uppercase font-extrabold text-[#10B981] tracking-widest bg-[#10B981]/15 px-2 py-0.5">
                        Sandbox QR Generated
                      </span>
                      
                      {/* Visual vector QR box mimicking local sync dynamic code */}
                      <div className="w-28 h-28 bg-white border border-slate-200 p-2 relative flex items-center justify-center">
                        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-slate-900" />
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-slate-900" />
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-slate-900" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-slate-900" />
                        
                        {/* Faux pixelated grid */}
                        <div className="w-24 h-24 grid grid-cols-6 gap-0.5 opacity-85 select-none pointer-events-none">
                          {Array.from({ length: 36 }).map((_, r) => {
                            const isFilled = (r * 13 + 7) % 3 === 0 || r < 6 || r % 6 === 0 || r > 30;
                            return (
                              <div key={r} className={`w-full h-full ${isFilled ? 'bg-slate-900' : 'bg-transparent'}`} />
                            );
                          })}
                        </div>
                        {/* Small center logo */}
                        <div className="absolute w-6 h-6 bg-white border border-slate-200 flex items-center justify-center text-[8px] font-extrabold text-[#10B981] select-none uppercase">
                          UPI
                        </div>
                      </div>

                      <div className="text-center">
                        <span className="font-mono text-[10px] font-bold text-slate-800 italic block">{onboardMerchantUpiHandle}</span>
                        <span className="text-[8px] text-slate-400 block uppercase font-bold tracking-tight mt-0.5">Instant Merchant QR Terminal</span>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* Family Step 1 */}
              {onboardingRole === 'family' && onboardingStep === 1 && (
                <div className="space-y-4 text-left">
                  <div className="bg-teal-50 border border-teal-100 p-4 rounded-2xl text-teal-800 space-y-1 block">
                    <span className="font-extrabold uppercase text-[10px] tracking-wide block">Step 1: Create Household Digital Profile</span>
                    <p className="text-[11px] leading-relaxed">
                      Connect your household to the blocks platform. This lets your neighborhood general stores extend trust credit lines (Khata) and offer localized home deliveries.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] uppercase font-black tracking-wide text-slate-400 block mb-1">Household Family Title</label>
                      <input 
                        type="text"
                        value={onboardFamilyName}
                        onChange={(e) => setOnboardFamilyName(e.target.value)}
                        placeholder="e.g. Joshi family block #5"
                        className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-805 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400/30 focus:border-teal-500 focus:bg-white font-bold transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-black tracking-wide text-slate-400 block mb-1">Representative Phone Number</label>
                        <input 
                          type="text"
                          value={onboardFamilyPhone}
                          onChange={(e) => setOnboardFamilyPhone(e.target.value)}
                          placeholder="e.g. +91 91204 88392"
                          className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs font-mono text-slate-808 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400/30 focus:border-teal-500 focus:bg-white font-bold transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-black tracking-wide text-slate-400 block mb-1">Household Member Count</label>
                        <select 
                          className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-805 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-400/30 focus:border-teal-500 focus:bg-white font-bold transition-all"
                          defaultValue="4 members"
                        >
                          <option value="2 members">2 members (Couples / Individual)</option>
                          <option value="4 members">4 members (Standard nuclear)</option>
                          <option value="6 members">6+ members (Joint family ecosystem)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Family Step 2 */}
              {onboardingRole === 'family' && onboardingStep === 2 && (
                <div className="space-y-4 text-left">
                  <div className="bg-teal-50 border border-teal-100 p-4 text-teal-800 space-y-1 block">
                    <span className="font-extrabold uppercase text-[10px] tracking-wide block">Step 2: Link with Local Retailing Partners</span>
                    <p className="text-[11px] leading-relaxed">
                      Connect your profile with your standard general merchant or daily local store. This enables dynamic billing checking and electronic book-entry synchronization.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Select Primary Retailer Partners</label>
                      <select 
                        value={onboardLinkedStoreId}
                        onChange={(e) => setOnboardLinkedStoreId(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 p-3 text-xs text-slate-850 font-bold"
                      >
                        {stores.map(s => (
                          <option key={s.id} value={s.id}>{s.name} ({s.distance})</option>
                        ))}
                      </select>
                    </div>

                    {/* Show selected store profile overview to simulate actual linkage */}
                    {stores.find(s => s.id === onboardLinkedStoreId) && (
                      <div className="border border-slate-200 p-4 bg-slate-50 flex items-center justify-between">
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 bg-emerald-100 text-emerald-800 font-bold">
                            Connection Match Eligible
                          </span>
                          <h4 className="text-sm font-black uppercase text-slate-900 mt-1">
                            {stores.find(s => s.id === onboardLinkedStoreId)?.name}
                          </h4>
                          <span className="text-[10px] text-slate-500 block leading-none">
                            🧭 Range: {stores.find(s => s.id === onboardLinkedStoreId)?.distance} • Open: {stores.find(s => s.id === onboardLinkedStoreId)?.openTime} - {stores.find(s => s.id === onboardLinkedStoreId)?.closeTime}
                          </span>
                        </div>
                        <div className="text-right text-xs">
                          <span className="text-[10px] text-slate-400 block">Current discount:</span>
                          <span className="text-[#10B981] font-bold">{stores.find(s => s.id === onboardLinkedStoreId)?.discount}% off checkout</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Family Step 3 */}
              {onboardingRole === 'family' && onboardingStep === 3 && (
                <div className="space-y-4 text-left">
                  <div className="bg-teal-50 border border-teal-100 p-4 text-teal-800 space-y-1 block">
                    <span className="font-extrabold uppercase text-[10px] tracking-wide block">Step 3: Establish Digital trust ledger credit line</span>
                    <p className="text-[11px] leading-relaxed">
                      Configure your neighborhood billing relation profile. The partner shop can authorize checkouts under your trust ledger up to the designated limits.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Initial Trust Limit Reference (Khata)</label>
                        <select 
                          value={onboardKhataLimit}
                          onChange={(e) => setOnboardKhataLimit(Number(e.target.value))}
                          className="w-full bg-slate-50 border border-slate-205 p-2.5 text-xs text-slate-900 font-bold focus:outline-none"
                        >
                          <option value={2000}>₹2,000 (Weekly micro staples)</option>
                          <option value={5000}>₹5,000 (Monthly standard family budget)</option>
                          <option value={10000}>₹10,000 (Premium joint house credits)</option>
                        </select>
                        <p className="text-[9px] text-slate-400 mt-1">
                          Your balance updates instantly when checkout is processed via LocalSync.
                        </p>
                      </div>

                      <div className="bg-slate-50 p-3 border space-y-1.5 text-slate-605">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Security Handshake:</span>
                        <p className="text-[9.5px] leading-relaxed">
                          Connecting to <span className="font-bold text-slate-900">{stores.find(s => s.id === onboardLinkedStoreId)?.name}</span>. Secure digital signing ensures zero disputes on accounting items.
                        </p>
                      </div>
                    </div>

                    {/* Dynamic Family access token visual */}
                    <div className="bg-slate-50 border p-4 flex flex-col items-center justify-center space-y-2.5">
                      <span className="text-[9px] uppercase font-extrabold text-teal-800 bg-teal-100 px-2 py-0.5 tracking-wider block text-center">
                        Access Token Generated
                      </span>

                      {/* Digital token simulation card */}
                      <div className="w-full bg-slate-900 p-3 text-white border border-slate-800 space-y-2 relative max-w-[210px] overflow-hidden text-left shadow-md">
                        <div className="absolute top-0 right-0 w-12 h-12 bg-teal-500/10 rounded-full blur-xs" />
                        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                          <div>
                            <span className="text-[8px] text-slate-400 uppercase font-mono tracking-wider block">LocalSync ID CARD</span>
                            <span className="text-[10px] font-black uppercase text-teal-400 block truncate">{onboardFamilyName}</span>
                          </div>
                          <Smartphone className="w-4 h-4 text-slate-400" />
                        </div>
                        <div className="flex justify-between items-end pt-1">
                          <span className="text-[9px] text-slate-400 font-mono tracking-widest leading-none block">LIMIT: ₹{onboardKhataLimit}</span>
                          <span className="text-[10px] font-bold text-teal-400 font-mono tracking-widest">984 510</span>
                        </div>
                      </div>

                      <span className="text-[8.5px] text-slate-400 text-center uppercase font-bold tracking-tight mt-0.5">
                        Flick this dynamic token code at checkout counters to link invoices
                      </span>
                    </div>

                  </div>
                </div>
              )}

            </div>

            {/* Modal Actions Footer */}
            <div className="p-5 bg-slate-50 border-t border-slate-100 flex justify-between items-center gap-4">
              
              {/* Back Button */}
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => {
                  if (onboardingStep > 1) {
                    setOnboardingStep(prev => prev - 1);
                  } else {
                    setShowOnboarding(false);
                  }
                }}
                className="text-xs uppercase font-extrabold tracking-wider text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-xl transition cursor-pointer"
              >
                {onboardingStep === 1 ? 'Cancel Tour' : '← Back Step'}
              </motion.button>

              {/* Next / Finish Button */}
              <div>
                {onboardingStep < 3 ? (
                  <motion.button 
                    whileHover={{ scale: 1.05, backgroundColor: "#10B981" }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => {
                      if (onboardingRole === 'shopkeeper') {
                        if (onboardingStep === 1 && !onboardStoreName.trim()) {
                          addToast("Please provide a Storefront Name first.", "alert");
                          return;
                        }
                      } else if (onboardingRole === 'family') {
                        if (onboardingStep === 1 && !onboardFamilyName.trim()) {
                          addToast("Please provide a Household title name first.", "alert");
                          return;
                        }
                      }
                      setOnboardingStep(prev => prev + 1);
                      addToast(`Proceeded to Step ${onboardingStep + 1}!`, "success");
                    }}
                    className="py-2.5 px-6 bg-slate-900 text-[#10B981] hover:text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition flex items-center gap-1 cursor-pointer"
                  >
                    Next Step →
                  </motion.button>
                ) : (
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={onboardingRole === 'shopkeeper' ? handleFinishShopkeeperOnboarding : handleFinishFamilyOnboarding}
                    className="py-2.5 px-6 bg-[#10B981] text-slate-950 hover:bg-emerald-600 font-extrabold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer shadow-md shadow-emerald-500/10"
                  >
                    {onboardingRole === 'shopkeeper' ? '✓ Finish & Launch store' : '✓ Finish & Sync Family Hub'}
                  </motion.button>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
