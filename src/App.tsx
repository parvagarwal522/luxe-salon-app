import React, { useState, useEffect } from 'react';
import { AppProvider, useAppContext } from './AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Calendar, 
  Gift, 
  ShoppingBag, 
  User as UserIcon, 
  Bell, 
  ChevronLeft,
  Star,
  Clock,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  ArrowRight
} from 'lucide-react';
import { SERVICES, STAFF, PRODUCTS, REVIEWS } from './constants';
import { Service, Product, Staff, Booking } from './types';

// --- Components ---

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'book', icon: Calendar, label: 'Book' },
    { id: 'rewards', icon: Gift, label: 'Rewards' },
    { id: 'shop', icon: ShoppingBag, label: 'Shop' },
    { id: 'profile', icon: UserIcon, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 px-6 py-3 flex justify-between items-center z-50 luxury-shadow">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex flex-col items-center gap-1 relative group"
          >
            <motion.div
              animate={{ scale: isActive ? 1.1 : 1, color: isActive ? '#D4AF37' : '#1A1A1A' }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 1.5} />
            </motion.div>
            <span className={`text-[10px] uppercase tracking-widest font-medium ${isActive ? 'text-secondary' : 'text-primary/40'}`}>
              {tab.label}
            </span>
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute -top-3 w-1 h-1 bg-secondary rounded-full"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
};

const Header = ({ title, showBack, onBack }: { title: string, showBack?: boolean, onBack?: () => void }) => {
  return (
    <header className="sticky top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 px-6 py-4 flex justify-between items-center border-b border-black/5">
      <div className="flex items-center gap-4">
        {showBack && (
          <button onClick={onBack} className="p-1 -ml-1">
            <ChevronLeft size={24} />
          </button>
        )}
        <h1 className="text-xl font-serif font-semibold tracking-tight">{title}</h1>
      </div>
      <button className="relative p-2">
        <Bell size={20} />
        <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full border-2 border-white" />
      </button>
    </header>
  );
};

// --- Screens ---

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-primary flex flex-col items-center justify-center z-[100]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-24 h-24 border-2 border-secondary rounded-full flex items-center justify-center mb-6 relative overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-secondary/20"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
          <span className="text-secondary text-4xl font-serif font-bold">L</span>
        </div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-secondary text-2xl font-serif tracking-[0.3em] uppercase"
        >
          Luxe Mumbai
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1 }}
          className="text-white/60 text-xs tracking-[0.2em] uppercase mt-2"
        >
          The Art of Grooming
        </motion.p>
      </motion.div>
    </div>
  );
};

const Onboarding = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0);
  const slides = [
    {
      title: "Luxury Services",
      desc: "Experience world-class hair, skin, and grooming services tailored for you.",
      image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Seamless Booking",
      desc: "Book your favorite stylists and time slots with just a few taps.",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Elite Rewards",
      desc: "Earn points on every visit and unlock exclusive membership benefits.",
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="fixed inset-0 bg-white z-[90] flex flex-col overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          className="flex-1 flex flex-col min-h-0"
        >
          <div className="flex-1 relative min-h-[300px]">
            <img src={slides[step].image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
          </div>
          <div className="px-8 py-8 flex flex-col items-center text-center flex-none">
            <h2 className="text-3xl font-serif mb-4">{slides[step].title}</h2>
            <p className="text-primary/60 leading-relaxed mb-4">{slides[step].desc}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="px-8 pb-10 flex flex-col items-center flex-none">
        <div className="flex gap-2 mb-6">
          {slides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-secondary' : 'w-2 bg-primary/10'}`} />
          ))}
        </div>
        <button
          onClick={() => step < 2 ? setStep(step + 1) : onComplete()}
          className="w-full bg-primary text-white py-4 rounded-full font-medium tracking-widest uppercase flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          {step === 2 ? "Get Started" : "Next"}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

const HomeScreen = ({ onBookNow }: { onBookNow: () => void }) => {
  return (
    <div className="pb-24">
      {/* Hero Banner */}
      <section className="px-6 pt-4">
        <div className="relative h-48 rounded-3xl overflow-hidden luxury-shadow">
          <img 
            src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-8">
            <span className="text-secondary font-medium tracking-widest uppercase text-xs mb-2">Summer Exclusive</span>
            <h2 className="text-white text-2xl font-serif mb-4">20% Off on All<br/>Skin Treatments</h2>
            <button onClick={onBookNow} className="w-fit bg-secondary text-primary px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="px-6 mt-8 flex gap-4 overflow-x-auto no-scrollbar py-2">
        <button onClick={onBookNow} className="flex-shrink-0 bg-accent px-6 py-4 rounded-2xl flex flex-col items-center gap-2 min-w-[120px]">
          <Calendar className="text-secondary" size={24} />
          <span className="text-xs font-semibold uppercase tracking-tighter">Book Service</span>
        </button>
        <div className="flex-shrink-0 bg-primary px-6 py-4 rounded-2xl flex flex-col items-center gap-2 min-w-[120px]">
          <Gift className="text-secondary" size={24} />
          <span className="text-xs font-semibold uppercase tracking-tighter text-white">My Rewards</span>
        </div>
        <div className="flex-shrink-0 border border-black/5 px-6 py-4 rounded-2xl flex flex-col items-center gap-2 min-w-[120px]">
          <ShoppingBag className="text-secondary" size={24} />
          <span className="text-xs font-semibold uppercase tracking-tighter">Shop Products</span>
        </div>
      </section>

      {/* Featured Services */}
      <section className="px-6 mt-10">
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-2xl font-serif">Featured Services</h3>
          <button className="text-secondary text-xs font-bold uppercase tracking-widest">View All</button>
        </div>
        <div className="grid grid-cols-1 gap-6">
          {SERVICES.slice(0, 2).map((service) => (
            <motion.div 
              key={service.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl overflow-hidden border border-black/5 luxury-shadow"
            >
              <div className="h-40 relative">
                <img src={service.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  ₹{service.price}
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-lg font-serif mb-1">{service.name}</h4>
                <div className="flex items-center gap-4 text-primary/40 text-xs">
                  <span className="flex items-center gap-1"><Clock size={12} /> {service.duration} mins</span>
                  <span className="flex items-center gap-1"><Star size={12} className="text-secondary fill-secondary" /> 4.9</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Membership Banner */}
      <section className="px-6 mt-10">
        <div className="bg-primary rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
          <h3 className="text-white text-2xl font-serif mb-2">Elite Membership</h3>
          <p className="text-white/60 text-sm mb-6">Unlock 20% discount on all services and priority booking.</p>
          <button className="bg-secondary text-primary px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
            Join Now
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 mt-10">
        <h3 className="text-2xl font-serif mb-6">What Our Clients Say</h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
          {REVIEWS.map((review) => (
            <div key={review.id} className="flex-shrink-0 w-72 bg-accent p-6 rounded-3xl">
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-secondary fill-secondary" />
                ))}
              </div>
              <p className="text-sm italic text-primary/80 mb-4">"{review.comment}"</p>
              <span className="text-xs font-bold uppercase tracking-widest">— {review.userName}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const BookingFlow = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const dates = ['Mar 10', 'Mar 11', 'Mar 12', 'Mar 13', 'Mar 14'];
  const times = ['10:00 AM', '11:30 AM', '01:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'];

  const handleConfirm = async () => {
    if (!selectedService || !selectedStaff) return;
    
    const booking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      serviceId: selectedService.id,
      staffId: selectedStaff.id,
      date: selectedDate,
      time: selectedTime,
      status: 'upcoming',
      price: selectedService.price
    };

    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...booking, userEmail: 'parvagarwal522@gmail.com' })
      });
      setStep(5);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="pb-24">
      <Header 
        title={step === 5 ? "Confirmed" : "Book Appointment"} 
        showBack={step > 1 && step < 5} 
        onBack={() => setStep(step - 1)} 
      />
      
      <div className="px-6 pt-6">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h3 className="text-xl font-serif mb-6">Select a Service</h3>
            <div className="grid grid-cols-1 gap-4">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedService(s); setStep(2); }}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-black/5 bg-white text-left luxury-shadow"
                >
                  <img src={s.image} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <h4 className="font-serif">{s.name}</h4>
                    <span className="text-xs text-primary/40">{s.duration} mins • ₹{s.price}</span>
                  </div>
                  <ChevronLeft size={20} className="rotate-180 text-secondary" />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h3 className="text-xl font-serif mb-6">Choose Stylist</h3>
            <div className="grid grid-cols-1 gap-4">
              {STAFF.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedStaff(s); setStep(3); }}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-black/5 bg-white text-left luxury-shadow"
                >
                  <img src={s.avatar} className="w-16 h-16 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <h4 className="font-serif">{s.name}</h4>
                    <span className="text-xs text-primary/40">{s.role}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-secondary">
                    <Star size={12} className="fill-secondary" /> {s.rating}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h3 className="text-xl font-serif mb-6">Select Date & Time</h3>
            
            <div className="flex gap-3 overflow-x-auto no-scrollbar mb-8">
              {dates.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDate(d)}
                  className={`flex-shrink-0 w-20 h-24 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${selectedDate === d ? 'bg-primary text-white' : 'bg-accent text-primary'}`}
                >
                  <span className="text-[10px] uppercase tracking-widest opacity-60">{d.split(' ')[0]}</span>
                  <span className="text-xl font-serif">{d.split(' ')[1]}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {times.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTime(t)}
                  className={`py-3 rounded-xl text-xs font-bold transition-all ${selectedTime === t ? 'bg-secondary text-primary' : 'bg-white border border-black/5'}`}
                >
                  {t}
                </button>
              ))}
            </div>

            <button
              disabled={!selectedDate || !selectedTime}
              onClick={() => setStep(4)}
              className="w-full bg-primary text-white py-4 rounded-full font-medium tracking-widest uppercase mt-12 disabled:opacity-50"
            >
              Review Booking
            </button>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h3 className="text-xl font-serif mb-6">Confirm Details</h3>
            <div className="bg-accent rounded-3xl p-6 mb-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-lg font-serif">{selectedService?.name}</h4>
                  <p className="text-xs text-primary/60">{selectedService?.duration} mins</p>
                </div>
                <span className="text-lg font-serif">₹{selectedService?.price}</span>
              </div>
              <div className="space-y-4 pt-6 border-t border-black/5">
                <div className="flex justify-between text-sm">
                  <span className="text-primary/40">Stylist</span>
                  <span className="font-medium">{selectedStaff?.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary/40">Date</span>
                  <span className="font-medium">{selectedDate}, 2024</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary/40">Time</span>
                  <span className="font-medium">{selectedTime}</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleConfirm}
              className="w-full bg-primary text-white py-4 rounded-full font-medium tracking-widest uppercase"
            >
              Confirm & Pay
            </button>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center pt-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12 }}
              className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mb-6"
            >
              <CheckCircle2 size={48} className="text-secondary" />
            </motion.div>
            <h3 className="text-3xl font-serif mb-4">Booking Successful!</h3>
            <p className="text-primary/60 mb-12">Your appointment with {selectedStaff?.name} has been confirmed for {selectedDate} at {selectedTime}.</p>
            <button
              onClick={onComplete}
              className="w-full bg-primary text-white py-4 rounded-full font-medium tracking-widest uppercase"
            >
              Back to Home
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const RewardsScreen = () => {
  const { points, addPoints } = useAppContext();
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<string | null>(null);

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSpinResult(null);
    
    setTimeout(() => {
      const results = ['50 Points', '10% Discount', 'Free Hair Spa', '20 Points', 'Better Luck Next Time'];
      const result = results[Math.floor(Math.random() * results.length)];
      setSpinResult(result);
      setIsSpinning(false);
      if (result.includes('Points')) {
        addPoints(parseInt(result));
      }
    }, 3000);
  };

  return (
    <div className="pb-24">
      <Header title="Loyalty Rewards" />
      <div className="px-6 pt-6">
        <div className="bg-primary rounded-3xl p-8 text-center relative overflow-hidden mb-10">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle,white_0%,transparent_70%)]" />
          </div>
          <span className="text-secondary text-xs font-bold uppercase tracking-[0.3em] mb-2 block">Your Balance</span>
          <h2 className="text-white text-5xl font-serif mb-2">{points}</h2>
          <p className="text-white/40 text-[10px] uppercase tracking-widest">Luxe Points</p>
        </div>

        <section className="mb-10">
          <h3 className="text-xl font-serif mb-6">Spin the Wheel</h3>
          <div className="flex flex-col items-center bg-accent rounded-3xl p-8">
            <div className="relative w-64 h-64 mb-8">
              <motion.div
                animate={{ rotate: isSpinning ? 1800 : 0 }}
                transition={{ duration: 3, ease: "circOut" }}
                className="w-full h-full rounded-full border-8 border-primary relative overflow-hidden"
                style={{ background: 'conic-gradient(#D4AF37 0deg 72deg, #1A1A1A 72deg 144deg, #D4AF37 144deg 216deg, #1A1A1A 216deg 288deg, #D4AF37 288deg 360deg)' }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full z-10 shadow-lg" />
                </div>
              </motion.div>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-8 bg-white clip-path-triangle z-20" />
            </div>
            
            {spinResult && (
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 text-center">
                <p className="text-xs uppercase tracking-widest text-primary/40 mb-1">You Won!</p>
                <p className="text-xl font-serif text-secondary">{spinResult}</p>
              </motion.div>
            )}

            <button
              onClick={handleSpin}
              disabled={isSpinning}
              className="bg-primary text-white px-12 py-3 rounded-full text-xs font-bold uppercase tracking-widest disabled:opacity-50"
            >
              {isSpinning ? "Spinning..." : "Spin Now"}
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-serif mb-6">Available Vouchers</h3>
          <div className="space-y-4">
            {[
              { title: '₹500 Off on Facial', points: 1000 },
              { title: 'Free Hair Wash', points: 500 },
            ].map((v, i) => (
              <div key={i} className="flex items-center justify-between p-6 rounded-2xl border border-black/5 bg-white luxury-shadow">
                <div>
                  <h4 className="font-serif">{v.title}</h4>
                  <span className="text-xs text-secondary font-bold">{v.points} Points</span>
                </div>
                <button className="bg-primary text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Redeem
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const ShopScreen = () => {
  const { addToCart, cart } = useAppContext();
  const [view, setView] = useState<'grid' | 'cart'>('grid');

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="pb-24">
      <Header 
        title={view === 'grid' ? "Luxe Shop" : "Your Cart"} 
        showBack={view === 'cart'} 
        onBack={() => setView('grid')} 
      />
      
      <div className="px-6 pt-6">
        {view === 'grid' ? (
          <>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-serif">Premium Products</h3>
              <button onClick={() => setView('cart')} className="relative p-2 bg-accent rounded-full">
                <ShoppingBag size={20} />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-primary text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {PRODUCTS.map((p) => (
                <motion.div 
                  key={p.id}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl overflow-hidden border border-black/5 luxury-shadow flex flex-col"
                >
                  <div className="h-40 relative">
                    <img src={p.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-[8px] uppercase tracking-widest text-primary/40 mb-1">{p.brand}</span>
                    <h4 className="text-sm font-serif mb-2 line-clamp-2 flex-1">{p.name}</h4>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-serif">₹{p.price}</span>
                      <button 
                        onClick={() => addToCart(p)}
                        className="p-2 bg-primary text-white rounded-full"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col min-h-[60vh]">
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-20">
                <ShoppingBag size={64} className="text-primary/10 mb-6" />
                <h3 className="text-2xl font-serif mb-2">Your cart is empty</h3>
                <p className="text-primary/40 text-sm mb-8">Looks like you haven't added any products yet.</p>
                <button onClick={() => setView('grid')} className="bg-primary text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
                  Start Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <img src={item.image} className="w-20 h-20 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                      <div className="flex-1">
                        <h4 className="font-serif">{item.name}</h4>
                        <p className="text-xs text-primary/40 mb-2">{item.brand}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-serif">₹{item.price}</span>
                          <div className="flex items-center gap-3 bg-accent px-3 py-1 rounded-full">
                            <button className="p-1"><Minus size={12} /></button>
                            <span className="text-xs font-bold">{item.quantity}</span>
                            <button className="p-1"><Plus size={12} /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-12 pt-8 border-t border-black/5">
                  <div className="flex justify-between mb-2">
                    <span className="text-primary/40">Subtotal</span>
                    <span className="font-medium">₹{total}</span>
                  </div>
                  <div className="flex justify-between mb-6">
                    <span className="text-primary/40">Shipping</span>
                    <span className="font-medium text-secondary">FREE</span>
                  </div>
                  <div className="flex justify-between mb-8 text-xl font-serif">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                  <button className="w-full bg-primary text-white py-4 rounded-full font-medium tracking-widest uppercase">
                    Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const ProfileScreen = () => {
  const { user } = useAppContext();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    fetch(`/api/bookings?email=${user?.email}`)
      .then(res => res.json())
      .then(data => setBookings(data));
  }, [user?.email]);

  return (
    <div className="pb-24">
      <Header title="My Profile" />
      <div className="px-6 pt-6">
        <div className="flex flex-col items-center mb-10">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full border-2 border-secondary p-1">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" 
                className="w-full h-full rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-secondary text-primary p-1.5 rounded-full border-2 border-white">
              <Star size={12} className="fill-primary" />
            </div>
          </div>
          <h2 className="text-2xl font-serif">{user?.name}</h2>
          <p className="text-primary/40 text-sm">{user?.membership} Member</p>
        </div>

        <section className="mb-10">
          <h3 className="text-xl font-serif mb-6">Booking History</h3>
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <p className="text-center text-primary/40 py-8 italic">No bookings found.</p>
            ) : (
              bookings.map((b) => {
                const service = SERVICES.find(s => s.id === b.serviceId);
                return (
                  <div key={b.id} className="p-6 rounded-3xl border border-black/5 bg-white luxury-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-serif">{service?.name}</h4>
                        <p className="text-xs text-primary/40">{b.date} at {b.time}</p>
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${b.status === 'upcoming' ? 'bg-secondary/20 text-secondary' : 'bg-primary/10 text-primary/40'}`}>
                        {b.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-black/5">
                      <span className="font-serif">₹{b.price}</span>
                      <button className="text-xs font-bold uppercase tracking-widest text-secondary">Details</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        <section className="space-y-4">
          <button className="w-full flex items-center justify-between p-6 rounded-2xl bg-accent">
            <div className="flex items-center gap-4">
              <UserIcon size={20} className="text-secondary" />
              <span className="font-medium">Edit Profile</span>
            </div>
            <ChevronLeft size={20} className="rotate-180 opacity-20" />
          </button>
          <button className="w-full flex items-center justify-between p-6 rounded-2xl bg-accent">
            <div className="flex items-center gap-4">
              <Bell size={20} className="text-secondary" />
              <span className="font-medium">Notifications</span>
            </div>
            <ChevronLeft size={20} className="rotate-180 opacity-20" />
          </button>
          <button className="w-full flex items-center justify-between p-6 rounded-2xl bg-accent">
            <div className="flex items-center gap-4 text-red-500">
              <Trash2 size={20} />
              <span className="font-medium">Logout</span>
            </div>
          </button>
        </section>
      </div>
    </div>
  );
};

// --- Main App ---

const AppContent = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const handleSplashComplete = () => {
    setShowSplash(false);
    try {
      const hasOnboarded = localStorage.getItem('onboarded');
      if (!hasOnboarded) {
        setShowOnboarding(true);
      }
    } catch (e) {
      // Fallback if localStorage is disabled
      setShowOnboarding(true);
    }
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    try {
      localStorage.setItem('onboarded', 'true');
    } catch (e) {
      console.error('Failed to save onboarding state', e);
    }
  };

  if (showSplash) return <SplashScreen onComplete={handleSplashComplete} />;
  if (showOnboarding) return <Onboarding onComplete={handleOnboardingComplete} />;

  return (
    <div className="min-h-screen bg-white max-w-md mx-auto relative shadow-2xl overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'home' && <HomeScreen onBookNow={() => setActiveTab('book')} />}
          {activeTab === 'book' && <BookingFlow onComplete={() => setActiveTab('home')} />}
          {activeTab === 'rewards' && <RewardsScreen />}
          {activeTab === 'shop' && <ShopScreen />}
          {activeTab === 'profile' && <ProfileScreen />}
        </motion.div>
      </AnimatePresence>
      
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
