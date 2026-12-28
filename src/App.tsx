import { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  Activity,
  BadgePercent,
  CheckCircle2,
  Clock,
  Droplets,
  FileText,
  HeartPulse,
  MapPin,
  Phone,
  Pill,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
  Truck,
  Wind,
} from 'lucide-react';
import {
  CartItem,
  ClinicalService,
  ConcernId,
  DeliveryLocation,
  JournalArticle,
  PackOption,
  Product,
  ProductClass,
  UploadedRx,
} from './types';
import {
  CLINICAL_SERVICES,
  DELIVERY_LOCATIONS,
  HEALTH_CONCERNS,
  JOURNAL_ARTICLES,
  PRODUCTS,
  SPOTLIGHT_PRODUCT,
  STORE_CONFIG,
  TESTIMONIALS,
} from './data/storeData';
import { ClearleafMark, Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { SpotlightSection } from './components/SpotlightSection';
import { PrescriptionSection } from './components/PrescriptionSection';
import { CartDrawer } from './components/CartDrawer';
import {
  JournalModal,
  LocationModal,
  ProductDetailModal,
  ServiceBookingModal,
  UploadRxModal,
} from './components/Modals';
import {
  AnimatedStat,
  CLINICAL_EASE,
  Reveal,
  ScrollProgressBar,
  StaggerGroup,
  StaggerItem,
} from './components/MotionPrimitives';

const CONCERN_ICONS = {
  Sun,
  Activity,
  Wind,
  Pill,
  Sparkles,
  HeartPulse,
  Droplets,
};

export default function App() {
  const [selectedConcern, setSelectedConcern] = useState<ConcernId>('all');
  const [classFilter, setClassFilter] = useState<'all' | ProductClass>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'rating'>('featured');
  const [showFullShelf, setShowFullShelf] = useState(false);

  const [selectedLocation, setSelectedLocation] = useState<DeliveryLocation>(
    DELIVERY_LOCATIONS[0]
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [uploadedRx, setUploadedRx] = useState<UploadedRx | null>(null);

  // Overlays
  const [cartOpen, setCartOpen] = useState(false);
  const [rxModalOpen, setRxModalOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeService, setActiveService] = useState<ClinicalService | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(heroScroll, [0, 1], [0, 36]);
  const badgeY = useTransform(heroScroll, [0, 1], [0, -24]);

  const pushToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2800);
  };

  const addPackToCart = (product: Product, pack: PackOption, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (it) => it.productId === product.id && it.packId === pack.id
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          packId: pack.id,
          name: product.name,
          packLabel: pack.label,
          unitPrice: pack.price,
          unitMrp: pack.mrp,
          quantity: qty,
          image: product.image,
          shelfAccent: product.shelfAccent,
          productClass: product.productClass,
          activeSalt: product.activeSalt,
        },
      ];
    });
    pushToast(`Added ${product.name} (${pack.label}) to bag`);
  };

  const getDefaultPack = (product: Product): PackOption =>
    product.packOptions.find((o) => o.price === product.price) ??
    product.packOptions[0];

  const handleQuickAdd = (product: Product) => {
    addPackToCart(product, getDefaultPack(product), 1);
  };

  const handleCardUpdateQty = (product: Product, delta: number) => {
    const defaultPack = getDefaultPack(product);
    updateCartQty(product.id, defaultPack.id, delta);
  };

  const updateCartQty = (productId: string, packId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((it) =>
          it.productId === productId && it.packId === packId
            ? { ...it, quantity: it.quantity + delta }
            : it
        )
        .filter((it) => it.quantity > 0)
    );
  };

  const removeCartItem = (productId: string, packId: string) => {
    setCart((prev) =>
      prev.filter((it) => !(it.productId === productId && it.packId === packId))
    );
  };

  const getProductCartQty = (productId: string) =>
    cart
      .filter((it) => it.productId === productId)
      .reduce((sum, it) => sum + it.quantity, 0);

  const totalCartCount = cart.reduce((sum, it) => sum + it.quantity, 0);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (selectedConcern !== 'all') {
      list = list.filter((p) => p.concern === selectedConcern);
    }
    if (classFilter !== 'all') {
      list = list.filter((p) => p.productClass === classFilter);
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedConcern, classFilter, sortBy]);

  const showCompactGrid =
    selectedConcern === 'all' &&
    classFilter === 'all' &&
    sortBy === 'featured' &&
    !showFullShelf;

  const visibleProducts = showCompactGrid
    ? filteredProducts.slice(0, 5)
    : filteredProducts;

  const handleSubmitRx = (rx: UploadedRx) => {
    setUploadedRx(rx);
    pushToast(`Prescription ${rx.id} sent for pharmacist check`);
  };

  const handleAdvanceRx = () => {
    setUploadedRx((prev) =>
      prev ? { ...prev, stage: Math.min(3, prev.stage + 1) as 1 | 2 | 3 } : null
    );
  };

  const handleCompleteOrder = (orderId: string) => {
    setCart([]);
    pushToast(`Demo order ${orderId} queued`);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSaved(true);
    setNewsletterEmail('');
    pushToast('Subscribed to the monthly dispensary letter');
  };

  return (
    <MotionConfig reducedMotion="user">
    <div id="top" className="min-h-screen bg-[#F5F6F3] text-[#101A16]">
      <ScrollProgressBar />
      <Navbar
        concerns={HEALTH_CONCERNS}
        products={PRODUCTS}
        selectedLocation={selectedLocation}
        cartCount={totalCartCount}
        hasUploadedRx={Boolean(uploadedRx)}
        onSelectConcern={(c) => {
          setSelectedConcern(c);
          setClassFilter('all');
        }}
        onOpenLocation={() => setLocationModalOpen(true)}
        onOpenCart={() => {
          setToast(null);
          setCartOpen(true);
        }}
        onOpenRxModal={() => setRxModalOpen(true)}
        onSelectProduct={setActiveProduct}
        onQuickAdd={handleQuickAdd}
      />

      <main>
        {/* ─── HERO ──────────────────────────────────────────────────────────── */}
        <section
          ref={heroRef}
          className="relative overflow-hidden text-white"
          style={{
            background:
              'linear-gradient(125deg, #0D2F25 0%, #11352B 58%, #14382E 100%)',
          }}
        >
          <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 pt-12 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pt-14">
            {/* Left Copy Column */}
            <div className="pb-12 lg:col-span-7 lg:pb-24 lg:pt-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: CLINICAL_EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-[#D9EAE2]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4F24B] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4F24B]" />
                </span>
                {selectedLocation.eta} across {selectedLocation.area}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, delay: 0.06, ease: CLINICAL_EASE }}
                className="mt-6 max-w-2xl text-[42px] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[58px] lg:text-[64px]"
              >
                Everyday medicines, checked by a real pharmacist.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.14, ease: CLINICAL_EASE }}
                className="mt-5 max-w-xl text-base leading-relaxed text-[#CFE0D8] sm:text-lg"
              >
                Order genuine prescriptions, daily vitamins, and home care essentials with transparent ingredient labels and calm same-day delivery.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: CLINICAL_EASE }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#shop"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#D4F24B] px-7 text-sm font-bold text-[#052217] transition-all hover:-translate-y-0.5 hover:bg-[#C6E63A]"
                >
                  Shop medicines
                </a>
                <button
                  type="button"
                  onClick={() => setRxModalOpen(true)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/12"
                >
                  <FileText className="h-4 w-4 text-[#D4F24B]" />
                  Upload prescription
                </button>
              </motion.div>

              {/* Compact Trust Rating Cluster */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: CLINICAL_EASE }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <div className="flex -space-x-1.5" aria-hidden="true">
                  {[
                    { init: 'MD', bg: '#E6F4EC', fg: '#083324' },
                    { init: 'RM', bg: '#DCF0FB', fg: '#164E63' },
                    { init: 'AN', bg: '#FBE7D6', fg: '#7C2D12' },
                    { init: 'KS', bg: '#D4F24B', fg: '#052217' },
                  ].map((av) => (
                    <span
                      key={av.init}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#11352B] text-[10px] font-bold"
                      style={{ backgroundColor: av.bg, color: av.fg }}
                    >
                      {av.init}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="tabular-nums flex items-center gap-1.5 text-sm font-semibold text-white">
                    <Star className="h-4 w-4 fill-[#D4F24B] text-[#D4F24B]" />
                    4.9 / 5
                    <span className="font-normal text-[#CFE0D8]">
                      from 2,400+ local families
                    </span>
                  </div>
                  <p className="text-xs text-[#9BB4A8]">
                    Every prescription reviewed before dispatch
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Seamless Studio Pharmacist Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.985, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.12, ease: CLINICAL_EASE }}
              className="relative lg:col-span-5"
            >
              <div className="relative mx-auto max-w-[440px] lg:max-w-none">
                <motion.img
                  style={{
                    y: portraitY,
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent 0%, black 18%, black 92%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to right, transparent 0%, black 18%, black 92%, transparent 100%)',
                  }}
                  src="/images/hero-pharmacist.jpg"
                  alt="Clearleaf pharmacist smiling while holding an amber medicine bottle"
                  className="block h-auto w-full object-cover object-top"
                />

                {/* Quiet Floating Dispatch Card with gentle parallax + ambient bob */}
                <motion.div
                  style={{ y: badgeY }}
                  className="absolute bottom-5 left-2 hidden sm:block lg:-left-6 lg:bottom-14"
                >
                  <motion.button
                    type="button"
                    onClick={() => setLocationModalOpen(true)}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/95 px-4 py-3 text-left text-[#101A16] shadow-xl shadow-black/20 backdrop-blur-md transition-shadow hover:shadow-2xl"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EC] text-[#0F5132]">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#101A16]">
                        Licensed verification
                      </div>
                      <div className="tabular-nums text-[11px] text-[#52625B]">
                        {selectedLocation.area} · {selectedLocation.eta}
                      </div>
                    </div>
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── PASTEL QUICK-ACTION BENTO STRIP ───────────────────────────────── */}
        <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid gap-4 md:grid-cols-3" stagger={0.08}>
            <StaggerItem>
            <button
              type="button"
              onClick={() => {
                document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                pushToast('Use code FIRST15 inside your bag for 15% off');
              }}
              className="flex h-full w-full items-start justify-between gap-4 rounded-2xl border border-[#F0D5BC] bg-[#FBE7D6] p-6 text-left transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="text-xs font-semibold text-[#7C3A12]">
                  Welcome saving
                </div>
                <h2 className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#2A1407]">
                  15% off first order
                </h2>
                <p className="mt-1 font-mono text-xs text-[#6B3716]">
                  Code: FIRST15 in your bag
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/75 text-[#7C3A12]">
                <BadgePercent className="h-5 w-5" />
              </span>
            </button>
            </StaggerItem>

            <StaggerItem>
            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              className="flex h-full w-full items-start justify-between gap-4 rounded-2xl border border-[#C3E1F2] bg-[#DCF0FB] p-6 text-left transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="text-xs font-semibold text-[#0C4A6E]">
                  Express dispatch
                </div>
                <h2 className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#082F49]">
                  {selectedLocation.eta}
                </h2>
                <p className="mt-1 text-xs text-[#0E5178]">
                  Free above {STORE_CONFIG.currency}
                  {STORE_CONFIG.freeDeliveryThreshold} · Change area
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/75 text-[#0C4A6E]">
                <Truck className="h-5 w-5" />
              </span>
            </button>
            </StaggerItem>

            <StaggerItem>
            <button
              type="button"
              onClick={() => setActiveService(CLINICAL_SERVICES[2])}
              className="flex h-full w-full items-start justify-between gap-4 rounded-2xl border border-[#C0E4CF] bg-[#DCF4E6] p-6 text-left transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="text-xs font-semibold text-[#0F5132]">
                  Clinical guidance
                </div>
                <h2 className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#052217]">
                  Talk to a pharmacist
                </h2>
                <p className="mt-1 text-xs text-[#16543A]">
                  Private 15-min review · Same-day slots
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/75 text-[#0F5132]">
                <Stethoscope className="h-5 w-5" />
              </span>
            </button>
            </StaggerItem>
          </StaggerGroup>
        </section>

        {/* ─── BROWSE BY HEALTH CONCERN ──────────────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101A16] sm:text-4xl">
                Shop by health concern
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#52625B] sm:text-base">
                Jump straight to pharmacist-vetted essentials organized by what you actually need today.
              </p>
            </div>
            {selectedConcern !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedConcern('all')}
                className="text-sm font-semibold text-[#083324] underline decoration-[#083324]/40 underline-offset-4 hover:decoration-[#083324]"
              >
                Show all concerns
              </button>
            )}
          </div>

          <div className="no-scrollbar mt-7 flex gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
            <button
              type="button"
              onClick={() => {
                setSelectedConcern('all');
                document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                selectedConcern === 'all'
                  ? 'border-[#083324] bg-[#083324] text-white'
                  : 'border-[#DCE1DC] bg-white text-[#101A16] hover:border-[#083324]/40'
              }`}
            >
              All essentials
            </button>

            {HEALTH_CONCERNS.map((c) => {
              const Icon = CONCERN_ICONS[c.iconName];
              const active = selectedConcern === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedConcern(c.id);
                    setShowFullShelf(true);
                    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border py-1.5 pl-2 pr-4 text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#083324] bg-[#083324] text-white'
                      : 'border-[#DCE1DC] bg-white text-[#101A16] hover:border-[#083324]/40'
                  }`}
                >
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-full"
                    style={{ backgroundColor: active ? '#D4F24B' : c.tint }}
                  >
                    <Icon className="h-3.5 w-3.5 text-[#052217]" />
                  </span>
                  {c.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* ─── CURATED DISPENSARY CATALOG ────────────────────────────────────── */}
        <section
          id="shop"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE1DC] pb-5">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#101A16] sm:text-3xl">
                {selectedConcern === 'all'
                  ? 'Everyday dispensary range'
                  : HEALTH_CONCERNS.find((c) => c.id === selectedConcern)?.label}
              </h2>
              <p className="mt-1 text-sm text-[#52625B]">
                Active ingredient, pack count, and clinical class shown plainly on every card.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex rounded-full border border-[#DCE1DC] bg-white p-1 text-xs font-semibold">
                {(['all', 'OTC', 'Rx Required', 'Device'] as const).map((cls) => {
                  const active = classFilter === cls;
                  return (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => {
                        setClassFilter(cls);
                        if (cls !== 'all') setShowFullShelf(true);
                      }}
                      className={`relative rounded-full px-3 py-1.5 transition-colors ${
                        active
                          ? 'text-white'
                          : 'text-[#52625B] hover:text-[#101A16]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="class-filter-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#083324]"
                        />
                      )}
                      <span className="relative z-10">
                        {cls === 'all' ? 'All' : cls === 'Rx Required' ? 'Rx' : cls}
                      </span>
                    </button>
                  );
                })}
              </div>

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'rating');
                  setShowFullShelf(true);
                }}
                aria-label="Sort products"
                className="rounded-full border border-[#DCE1DC] bg-white px-3.5 py-2 text-xs font-semibold text-[#101A16] focus:border-[#083324] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#DCE1DC] bg-white p-12 text-center">
              <h3 className="text-lg font-bold text-[#101A16]">
                No items match this filter combination
              </h3>
              <p className="mt-1.5 text-sm text-[#52625B]">
                Reset the filter or upload your prescription so we can verify availability directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedConcern('all');
                  setClassFilter('all');
                }}
                className="mt-5 rounded-full bg-[#083324] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleProducts.map((product, idx) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.44,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: CLINICAL_EASE,
                  }}
                >
                  <ProductCard
                    product={product}
                    cartQty={getProductCartQty(product.id)}
                    onQuickView={setActiveProduct}
                    onAdd={handleQuickAdd}
                    onUpdateQty={handleCardUpdateQty}
                  />
                </motion.div>
              ))}

              {/* 6th symmetric editorial action tile in default 3×2 view */}
              {showCompactGrid && (
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#083324] p-7 text-white">
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4F24B] text-[#052217]">
                      <FileText className="h-5 w-5" />
                    </span>
                    <h3 className="mt-6 text-2xl font-bold leading-snug tracking-[-0.02em]">
                      Looking for a specific prescription?
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#CFE0D8]">
                      Attach your doctor’s note directly. We stock 4,000+ clinical lines beyond our quick-order highlights, with honest generic alternatives when available.
                    </p>
                  </div>

                  <div className="mt-8 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setRxModalOpen(true)}
                      className="w-full rounded-full bg-[#D4F24B] px-5 py-3 text-sm font-bold text-[#052217] transition-colors hover:bg-[#C6E63A]"
                    >
                      Upload prescription
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowFullShelf(true)}
                      className="w-full rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      Show all {PRODUCTS.length} items
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {!showCompactGrid &&
            selectedConcern === 'all' &&
            classFilter === 'all' &&
            sortBy === 'featured' && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setShowFullShelf(false)}
                  className="rounded-full border border-[#DCE1DC] bg-white px-5 py-2.5 text-sm font-semibold text-[#101A16] hover:border-[#083324]/40"
                >
                  Collapse to featured range
                </button>
              </div>
            )}
        </section>

        {/* ─── INTERACTIVE PRODUCT SPOTLIGHT ─────────────────────────────────── */}
        <SpotlightSection
          product={SPOTLIGHT_PRODUCT}
          onAddPack={addPackToCart}
          onOpenDetails={setActiveProduct}
        />

        {/* ─── PRESCRIPTION UPLOAD WORKFLOW ──────────────────────────────────── */}
        <PrescriptionSection
          selectedLocation={selectedLocation}
          uploadedRx={uploadedRx}
          onSubmitRx={handleSubmitRx}
          onAdvanceStage={handleAdvanceRx}
          onClearRx={() => setUploadedRx(null)}
        />

        {/* ─── CLINICAL SERVICES & HOME LABS ─────────────────────────────────── */}
        <section
          id="services"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101A16] sm:text-4xl">
                At the counter, or at your doorstep
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#52625B] sm:text-base">
                Walk-in checks, private medicines reviews, and NABL-certified home lab panels with plain-language reporting.
              </p>
            </div>
          </div>

          <div className="mt-10 divide-y divide-[#DCE1DC] border-y border-[#DCE1DC]">
            {CLINICAL_SERVICES.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => setActiveService(srv)}
                className="group grid w-full grid-cols-1 items-center gap-4 px-2 py-6 text-left transition-colors hover:bg-white sm:px-4 md:grid-cols-12"
              >
                <span className="font-mono text-sm font-medium text-[#0E5C40] md:col-span-1">
                  {srv.number}
                </span>

                <div className="md:col-span-6">
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-[#101A16] transition-colors group-hover:text-[#083324]">
                    {srv.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#52625B]">{srv.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      srv.feeLabel.toLowerCase().includes('free')
                        ? 'bg-[#E6F4EC] text-[#0F5132]'
                        : 'bg-[#ECEFEA] text-[#101A16]'
                    }`}
                  >
                    {srv.feeLabel}
                  </span>
                  <span className="text-xs text-[#52625B]">{srv.turnaround}</span>
                </div>

                <div className="md:col-span-2 md:text-right">
                  <span className="inline-flex h-9 items-center rounded-full border border-[#DCE1DC] bg-white px-4 text-xs font-semibold text-[#083324] transition-colors group-hover:border-[#083324] group-hover:bg-[#083324] group-hover:text-white">
                    Book slot
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ─── SUPERINTENDENT PHARMACIST AUTHORITY BAND ──────────────────────── */}
        <section className="bg-[#083324] text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid items-start gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-wider text-[#D4F24B]">
                  Superintendent pharmacist
                </p>
                <blockquote className="mt-5 font-serif text-[34px] italic leading-[1.18] tracking-[-0.01em] text-white sm:text-[46px]">
                  “{STORE_CONFIG.superintendent.quote}”
                </blockquote>

                <div className="mt-8 border-t border-white/15 pt-5">
                  <div className="text-base font-bold text-white">
                    {STORE_CONFIG.superintendent.name}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-[#9BB4A8]">
                    {STORE_CONFIG.superintendent.credentials}
                  </div>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#CFE0D8]">
                    {STORE_CONFIG.superintendent.bio}
                  </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 lg:col-span-5">
                {STORE_CONFIG.stats.map((st) => (
                  <div
                    key={st.label}
                    className="flex flex-col justify-between bg-[#083324] p-6 sm:p-7"
                  >
                    <div className="tabular-nums text-3xl font-bold tracking-[-0.03em] text-[#D4F24B] sm:text-4xl">
                      <AnimatedStat value={st.value} />
                    </div>
                    <div className="mt-3 text-xs leading-snug text-[#CFE0D8] sm:text-sm">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── CUSTOMER STORIES ──────────────────────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101A16] sm:text-4xl">
              Neighbors who stayed with us
            </h2>
          </div>

          <StaggerGroup className="mt-9 grid gap-5 md:grid-cols-3" stagger={0.08}>
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.id}>
              <figure
                className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE1DC] bg-white p-6 sm:p-7"
              >
                <div>
                  <div className="flex gap-1 text-[#0E5C40]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-[15px] leading-relaxed text-[#25332D]">
                    “{t.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-[#ECEFEA] pt-4">
                  <div className="text-sm font-bold text-[#101A16]">{t.name}</div>
                  <div className="mt-0.5 text-xs text-[#52625B]">
                    {t.neighborhood} · {t.tag}
                  </div>
                </figcaption>
              </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* ─── HEALTH JOURNAL ────────────────────────────────────────────────── */}
        <section
          id="journal"
          className="border-t border-[#DCE1DC] bg-white py-16 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101A16] sm:text-4xl">
                  Written by the people who dispense
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#52625B] sm:text-base">
                  Practical guides on timing, reading supplement labels, and reliable home monitoring.
                </p>
              </div>
            </div>

            <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3" stagger={0.08}>
              {JOURNAL_ARTICLES.map((art) => (
                <StaggerItem key={art.id}>
                <article
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE1DC] bg-[#F5F6F3] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#083324]/40 hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#52625B]">
                      <span className="rounded-full bg-white px-2.5 py-1 font-semibold text-[#083324] border border-[#DCE1DC]">
                        {art.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {art.readTime}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveArticle(art)}
                      className="mt-5 block text-left"
                    >
                      <h3 className="text-xl font-bold leading-snug tracking-[-0.02em] text-[#101A16] transition-colors group-hover:text-[#083324]">
                        {art.title}
                      </h3>
                    </button>
                    <p className="mt-3 text-sm leading-relaxed text-[#52625B]">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DCE1DC] pt-4">
                    <div className="text-xs">
                      <div className="font-semibold text-[#101A16]">{art.author}</div>
                      <div className="text-[#52625B]">{art.publishedDate}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(art)}
                      className="rounded-full border border-[#083324]/30 px-3.5 py-1.5 text-xs font-semibold text-[#083324] transition-colors group-hover:border-[#083324] group-hover:bg-[#083324] group-hover:text-white"
                    >
                      Read guide
                    </button>
                  </div>
                </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* ─── VISIT STORE & TABULAR HOURS CTA ───────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal className="grid items-center gap-10 rounded-[28px] border border-[#DCE1DC] bg-white p-7 sm:p-11 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#101A16] sm:text-5xl">
                Come in, or let us come to you.
              </h2>
              <p className="mt-4 flex items-start gap-2 text-sm text-[#52625B] sm:text-base">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#083324]" />
                {STORE_CONFIG.address}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setRxModalOpen(true)}
                  className="inline-flex h-11 items-center rounded-full bg-[#083324] px-6 text-sm font-semibold text-white hover:bg-[#0D4330]"
                >
                  Upload prescription
                </button>
                <a
                  href={`tel:${STORE_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#DCE1DC] px-5 text-sm font-semibold text-[#101A16] hover:bg-[#F5F6F3]"
                >
                  <Phone className="h-4 w-4 text-[#083324]" />
                  <span className="tabular-nums">{STORE_CONFIG.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#F5F6F3] p-6">
                <div className="font-mono text-xs uppercase tracking-wider text-[#52625B]">
                  Counter hours
                </div>
                <dl className="mt-4 divide-y divide-[#DCE1DC] text-sm">
                  {STORE_CONFIG.hours.map((h) => (
                    <div
                      key={h.days}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <dt className="text-[#3D4D46]">{h.days}</dt>
                      <dd className="tabular-nums font-mono text-xs font-medium text-[#101A16]">
                        {h.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ─── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="bg-[#052217] text-[#CFE0D8]">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-b border-white/12 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <ClearleafMark className="h-8 w-8" />
                <span className="text-lg font-bold tracking-[-0.02em] text-white">
                  {STORE_CONFIG.fullName}
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A8C1B6]">
                An independent neighborhood pharmacy pairing calm clinical care with genuine everyday medicines and transparent delivery.
              </p>

              {/* Calm Newsletter Form */}
              <div className="mt-6">
                <div className="text-xs font-semibold text-white">
                  The Dispensary Letter
                </div>
                <p className="mt-1 text-xs text-[#9BB4A8]">
                  One seasonal pharmacist note each month. No spam or urgency.
                </p>
                {newsletterSaved ? (
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4F24B]">
                    <CheckCircle2 className="h-4 w-4" />
                    You are subscribed in this demo.
                  </p>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="mt-3 flex gap-2">
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Email address for newsletter"
                      className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-xs text-white placeholder:text-[#9BB4A8] focus:border-[#D4F24B] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-full bg-[#D4F24B] px-4 py-2 text-xs font-bold text-[#052217] hover:bg-[#C6E63A]"
                    >
                      Join
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  Shop
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {HEALTH_CONCERNS.slice(0, 5).map((c) => (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedConcern(c.id);
                          setShowFullShelf(true);
                          document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-[#A8C1B6] transition-colors hover:text-[#D4F24B]"
                      >
                        {c.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  Pharmacy Services
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() => setRxModalOpen(true)}
                      className="text-[#A8C1B6] transition-colors hover:text-[#D4F24B]"
                    >
                      Upload Prescription
                    </button>
                  </li>
                  <li>
                    <a
                      href="#prescription"
                      className="text-[#A8C1B6] transition-colors hover:text-[#D4F24B]"
                    >
                      Repeat Refill Sync
                    </a>
                  </li>
                  <li>
                    <a
                      href="#services"
                      className="text-[#A8C1B6] transition-colors hover:text-[#D4F24B]"
                    >
                      Blood Pressure Checks
                    </a>
                  </li>
                  <li>
                    <a
                      href="#services"
                      className="text-[#A8C1B6] transition-colors hover:text-[#D4F24B]"
                    >
                      Home Lab Panels
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                  Contact
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#A8C1B6]">
                  <li>{STORE_CONFIG.phone}</li>
                  <li className="break-all">{STORE_CONFIG.email}</li>
                  <li>Hauz Khas Enclave, New Delhi</li>
                  <li className="pt-1 font-mono text-xs text-[#9BB4A8]">
                    License: {STORE_CONFIG.licenseNumber}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#8AA398] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {STORE_CONFIG.fullName}. Client presentation demo — sample products, prices, and license IDs are illustrative.
            </p>
            <p>Always consult your physician before changing prescribed medication.</p>
          </div>
        </div>
      </footer>

      {/* ─── INTERACTIVE DRAWERS & MODALS ──────────────────────────────────── */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        location={selectedLocation}
        uploadedRx={uploadedRx}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onOpenRxModal={() => setRxModalOpen(true)}
        onCompleteOrder={handleCompleteOrder}
      />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddPack={addPackToCart}
      />

      <UploadRxModal
        open={rxModalOpen}
        location={selectedLocation}
        uploadedRx={uploadedRx}
        onClose={() => setRxModalOpen(false)}
        onSubmitRx={handleSubmitRx}
        onAdvanceStage={handleAdvanceRx}
        onClearRx={() => setUploadedRx(null)}
      />

      <LocationModal
        open={locationModalOpen}
        locations={DELIVERY_LOCATIONS}
        selectedId={selectedLocation.id}
        onSelect={(loc) => {
          setSelectedLocation(loc);
          pushToast(`Delivery updated to ${loc.area} (${loc.eta})`);
        }}
        onClose={() => setLocationModalOpen(false)}
      />

      <ServiceBookingModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onConfirmed={(title) => pushToast(`Requested slot for ${title}`)}
      />

      <JournalModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      {/* Live Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#083324] px-5 py-3 text-sm font-medium text-white shadow-xl shadow-black/25"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4F24B]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
