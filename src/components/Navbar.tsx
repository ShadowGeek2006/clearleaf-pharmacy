import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  FileText,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Activity,
  Wind,
  Pill,
  HeartPulse,
  Droplets,
  Truck,
  X,
} from 'lucide-react';
import {
  ConcernId,
  DeliveryLocation,
  HealthConcern,
  Product,
} from '../types';
import { STORE_CONFIG } from '../data/storeData';

const ICON_MAP = {
  Sun,
  Activity,
  Wind,
  Pill,
  Sparkles,
  HeartPulse,
  Droplets,
};

interface NavbarProps {
  concerns: HealthConcern[];
  products: Product[];
  selectedLocation: DeliveryLocation;
  cartCount: number;
  hasUploadedRx: boolean;
  onSelectConcern: (concern: ConcernId) => void;
  onOpenLocation: () => void;
  onOpenCart: () => void;
  onOpenRxModal: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ClearleafMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <rect width="32" height="32" rx="8" fill="#083324" />
      <path
        d="M13.6 7.8h4.8v5.8h5.8v4.8h-5.8v5.8h-4.8v-5.8H7.8v-4.8h5.8V7.8z"
        fill="#D4F24B"
      />
    </svg>
  );
}

export function Navbar({
  concerns,
  products,
  selectedLocation,
  cartCount,
  hasUploadedRx,
  onSelectConcern,
  onOpenLocation,
  onOpenCart,
  onOpenRxModal,
  onSelectProduct,
  onQuickAdd,
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setCategoriesOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const q = searchQuery.trim().toLowerCase();
  const matchedProducts = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.activeSalt.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.concernLabel.toLowerCase().includes(q) ||
          p.keywords.some((k) => k.toLowerCase().includes(q))
      )
    : products.slice(0, 4);

  const handleJumpConcern = (id: ConcernId) => {
    onSelectConcern(id);
    setCategoriesOpen(false);
    setMobileMenuOpen(false);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Utility Trust Strip */}
      <div className="bg-[#052217] text-[#E8EEEA]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#D4F24B]" />
              Free delivery above {STORE_CONFIG.currency}
              {STORE_CONFIG.freeDeliveryThreshold}
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D4F24B]" />
              Licensed Dispensary ({STORE_CONFIG.licenseNumber})
            </span>
          </div>
          <a
            href={`tel:${STORE_CONFIG.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 text-[#E8EEEA] transition-colors hover:text-[#D4F24B]"
          >
            <Phone className="h-3.5 w-3.5 text-[#D4F24B]" />
            <span className="hidden sm:inline">Pharmacist desk:</span>
            <span className="tabular-nums font-medium">{STORE_CONFIG.phone}</span>
          </a>
        </div>
      </div>

      {/* Main Conversion Navbar */}
      <div className="border-b border-[#DCE1DC] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand + Categories */}
          <div className="flex items-center gap-3 lg:gap-5">
            <a
              href="#top"
              className="flex shrink-0 items-center gap-2.5 focus-visible:rounded-lg"
            >
              <ClearleafMark className="h-8 w-8 shrink-0" />
              <div className="flex flex-col leading-none">
                <span className="text-[17px] font-bold tracking-[-0.02em] text-[#083324]">
                  {STORE_CONFIG.brandName}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[#52625B]">
                  Pharmacy
                </span>
              </div>
            </a>

            {/* Categories Dropdown */}
            <div ref={categoryRef} className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => setCategoriesOpen((prev) => !prev)}
                aria-expanded={categoriesOpen}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE1DC] bg-[#F5F6F3] px-3.5 py-2 text-sm font-medium text-[#101A16] transition-colors hover:border-[#083324]/30 hover:bg-[#EBEEE9]"
              >
                Categories
                <ChevronDown
                  className={`h-4 w-4 text-[#52625B] transition-transform duration-200 ${
                    categoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
              {categoriesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full mt-2 w-[420px] rounded-2xl border border-[#DCE1DC] bg-white p-3 shadow-xl shadow-[#083324]/10"
                >
                  <div className="grid grid-cols-1 gap-1">
                    {concerns.map((c) => {
                      const Icon = ICON_MAP[c.iconName];
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => handleJumpConcern(c.id)}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#F5F6F3]"
                        >
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                            style={{ backgroundColor: c.tint }}
                          >
                            <Icon className="h-4 w-4 text-[#083324]" />
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-[#101A16]">
                              {c.label}
                            </div>
                            <div className="text-xs text-[#52625B]">
                              {c.shortNote}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2 border-t border-[#DCE1DC] pt-2">
                    <button
                      type="button"
                      onClick={() => handleJumpConcern('all')}
                      className="w-full rounded-xl px-3 py-2 text-center text-sm font-semibold text-[#083324] transition-colors hover:bg-[#E6F4EC]"
                    >
                      View all medicines & devices
                    </button>
                  </div>
                </motion.div>
              )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center: Predictive Search Bar */}
          <div ref={searchRef} className="relative hidden max-w-md flex-1 md:block lg:max-w-lg">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#52625B]" />
              <input
                type="text"
                role="searchbox"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search medicines, salts, or symptoms..."
                aria-label="Search medicines, active salts, or symptoms"
                className="w-full rounded-full border border-[#DCE1DC] bg-[#F5F6F3] py-2.5 pl-11 pr-9 text-sm text-[#101A16] placeholder:text-[#667770] transition-colors focus:border-[#083324] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 rounded-full p-1 text-[#52625B] hover:bg-[#DCE1DC]/60 hover:text-[#101A16]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {searchOpen && (
              <div className="animate-modal-in absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-[#DCE1DC] bg-white shadow-xl shadow-[#083324]/10">
                <div className="flex items-center justify-between border-b border-[#DCE1DC] bg-[#F5F6F3] px-4 py-2 text-xs text-[#52625B]">
                  <span>
                    {q
                      ? `${matchedProducts.length} match${matchedProducts.length === 1 ? '' : 'es'} for "${searchQuery}"`
                      : 'Popular searches: Vitamin D3, Fever, Acidity, BP'}
                  </span>
                </div>
                {matchedProducts.length > 0 ? (
                  <ul className="max-h-[320px] divide-y divide-[#ECEFEA] overflow-y-auto">
                    {matchedProducts.map((p) => (
                      <li
                        key={p.id}
                        className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#F8F9F7]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(p);
                            setSearchOpen(false);
                          }}
                          className="flex min-w-0 flex-1 items-center gap-3 text-left"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E9E4] bg-[#F1F2ED]">
                            {p.image ? (
                              <img
                                src={p.image}
                                alt={p.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span
                                className="text-[11px] font-mono font-medium"
                                style={{ color: p.shelfAccent ?? '#083324' }}
                              >
                                {p.sku}
                              </span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-sm font-semibold text-[#101A16]">
                                {p.name}
                              </span>
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                  p.productClass === 'Rx Required'
                                    ? 'bg-[#FEF3C7] text-[#92400E]'
                                    : p.productClass === 'Device'
                                    ? 'bg-[#E8F1FB] text-[#1E4D7B]'
                                    : 'bg-[#E6F4EC] text-[#0F5132]'
                                }`}
                              >
                                {p.productClass === 'Rx Required' ? 'Rx' : p.productClass}
                              </span>
                            </div>
                            <p className="truncate text-xs text-[#52625B]">
                              {p.activeSalt} · {p.packSize}
                            </p>
                          </div>
                        </button>
                        <div className="flex shrink-0 items-center gap-2.5">
                          <span className="tabular-nums text-sm font-semibold text-[#101A16]">
                            {STORE_CONFIG.currency}
                            {p.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              onQuickAdd(p);
                              setSearchOpen(false);
                            }}
                            className="rounded-full bg-[#083324] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0D4330]"
                          >
                            Add
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-5 text-center">
                    <p className="text-sm font-medium text-[#101A16]">
                      No direct match in our quick-order shelf.
                    </p>
                    <p className="mt-1 text-xs text-[#52625B]">
                      Upload your prescription and our pharmacist can source it for you.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        onOpenRxModal();
                      }}
                      className="mt-3 rounded-full bg-[#D4F24B] px-4 py-2 text-xs font-semibold text-[#052217] hover:bg-[#C6E63A]"
                    >
                      Upload Prescription
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Location + Cart + Upload Rx */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenLocation}
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-left text-xs transition-colors hover:bg-[#F5F6F3] xl:flex"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#083324]" />
              <div className="leading-tight">
                <div className="text-[11px] text-[#52625B]">Deliver to</div>
                <div className="font-semibold text-[#101A16]">
                  {selectedLocation.area}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE1DC] bg-white text-[#083324] transition-colors hover:bg-[#F5F6F3]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                  className="tabular-nums absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#083324] px-1 text-[11px] font-bold text-[#D4F24B]"
                >
                  {cartCount}
                </motion.span>
              )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={onOpenRxModal}
              className="inline-flex items-center gap-2 rounded-full bg-[#083324] py-1.5 pl-4 pr-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D4330]"
            >
              <span className="hidden sm:inline">
                {hasUploadedRx ? 'Rx Attached' : 'Upload Prescription'}
              </span>
              <span className="sm:hidden">Rx</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4F24B] text-[#052217]">
                <FileText className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE1DC] text-[#101A16] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="animate-fade-in border-t border-[#DCE1DC] bg-white px-4 pb-5 pt-3 md:hidden">
            <div className="relative mb-3 flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#52625B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicines or symptoms..."
                className="w-full rounded-full border border-[#DCE1DC] bg-[#F5F6F3] py-2.5 pl-10 pr-4 text-sm text-[#101A16] focus:border-[#083324] focus:bg-white focus:outline-none"
              />
            </div>

            {q && (
              <div className="mb-3 divide-y divide-[#ECEFEA] rounded-xl border border-[#DCE1DC] bg-[#FAFBFA]">
                {matchedProducts.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(p);
                      setMobileMenuOpen(false);
                    }}
                    className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm"
                  >
                    <span className="truncate font-medium text-[#101A16]">{p.name}</span>
                    <span className="tabular-nums ml-3 font-semibold text-[#083324]">
                      {STORE_CONFIG.currency}
                      {p.price}
                    </span>
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onOpenLocation();
                setMobileMenuOpen(false);
              }}
              className="mb-3 flex w-full items-center justify-between rounded-xl bg-[#F5F6F3] px-3.5 py-2.5 text-sm"
            >
              <span className="inline-flex items-center gap-2 font-medium text-[#101A16]">
                <MapPin className="h-4 w-4 text-[#083324]" />
                {selectedLocation.area}, {selectedLocation.city}
              </span>
              <span className="text-xs font-semibold text-[#083324]">Change</span>
            </button>

            <nav className="grid grid-cols-2 gap-2 text-sm font-medium">
              <a
                href="#shop"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border border-[#DCE1DC] px-3 py-2.5 text-[#101A16]"
              >
                Shop Medicines
              </a>
              <a
                href="#prescription"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border border-[#DCE1DC] px-3 py-2.5 text-[#101A16]"
              >
                Repeat Rx
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border border-[#DCE1DC] px-3 py-2.5 text-[#101A16]"
              >
                Services & Labs
              </a>
              <a
                href="#journal"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border border-[#DCE1DC] px-3 py-2.5 text-[#101A16]"
              >
                Health Journal
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
