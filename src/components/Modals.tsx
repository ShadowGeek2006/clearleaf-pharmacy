import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import {
  ClinicalService,
  DeliveryLocation,
  JournalArticle,
  PackOption,
  Product,
  UploadedRx,
} from '../types';
import { STORE_CONFIG } from '../data/storeData';
import { RxUploaderPanel } from './PrescriptionSection';

function ModalShell({
  title,
  onClose,
  maxWidth = 'max-w-2xl',
  children,
}: {
  title: string;
  onClose: () => void;
  maxWidth?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="animate-fade-in fixed inset-0 bg-[#052217]/55 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className={`animate-modal-in relative max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-3xl border border-[#DCE1DC] bg-white shadow-2xl`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#ECEFEA] bg-white/95 px-6 py-4 backdrop-blur-md">
          <h2 className="text-base font-bold text-[#101A16]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE1DC] text-[#52625B] hover:bg-[#F5F6F3] hover:text-[#101A16]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function ProductDetailModal({
  product,
  onClose,
  onAddPack,
}: {
  product: Product | null;
  onClose: () => void;
  onAddPack: (product: Product, pack: PackOption, qty: number) => void;
}) {
  const [packId, setPackId] = useState(product?.packOptions[0]?.id ?? '');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setPackId(product.packOptions[0].id);
      setQty(1);
    }
  }, [product]);

  if (!product) return null;

  const pack =
    product.packOptions.find((o) => o.id === packId) ?? product.packOptions[0];

  return (
    <ModalShell title={`${product.brand} · ${product.sku}`} onClose={onClose} maxWidth="max-w-3xl">
      <div className="grid gap-7 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#E5E9E4] bg-[#EFEFE9]">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            ) : (
              <div className="flex aspect-square items-center justify-center p-6">
                <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-md border border-[#D4DAD4] bg-white p-5">
                  <div
                    className="absolute left-0 right-0 top-0 h-2"
                    style={{ backgroundColor: product.shelfAccent ?? '#083324' }}
                  />
                  <span className="font-mono text-xs text-[#52625B] pt-1">{product.sku}</span>
                  <div>
                    <div className="text-xl font-bold text-[#101A16]">{product.name}</div>
                    <div className="mt-1 text-xs text-[#52625B]">{product.activeSalt}</div>
                  </div>
                  <div className="border-t border-[#ECEFEA] pt-2 text-xs font-medium text-[#101A16]">
                    {pack.label}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                product.productClass === 'Rx Required'
                  ? 'bg-[#FEF3C7] text-[#92400E]'
                  : product.productClass === 'Device'
                  ? 'bg-[#E8F1FB] text-[#1E4D7B]'
                  : 'bg-[#E6F4EC] text-[#0F5132]'
              }`}
            >
              {product.productClass}
            </span>
            <span className="tabular-nums inline-flex items-center gap-1 text-xs font-medium text-[#101A16]">
              <Star className="h-3.5 w-3.5 fill-[#0E5C40] text-[#0E5C40]" />
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[#101A16]">
            {product.name}
          </h3>
          <p className="mt-1 font-mono text-xs text-[#52625B]">
            Active: {product.activeSalt}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#42524C]">
            {product.description}
          </p>

          {/* Pack selection */}
          <div className="mt-5">
            <div className="text-xs font-semibold text-[#101A16]">Choose pack size</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.packOptions.map((opt) => {
                const active = opt.id === pack.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPackId(opt.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#083324] text-white'
                        : 'border border-[#DCE1DC] bg-[#F5F6F3] text-[#101A16] hover:border-[#083324]/40'
                    }`}
                  >
                    {active && <Check className="h-3 w-3 text-[#D4F24B]" />}
                    {opt.label} · {STORE_CONFIG.currency}
                    {opt.price}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price + Add */}
          <div className="mt-5 flex flex-wrap items-center gap-3 border-y border-[#ECEFEA] py-4">
            <div className="mr-auto">
              <span className="tabular-nums text-2xl font-bold text-[#101A16]">
                {STORE_CONFIG.currency}
                {pack.price * qty}
              </span>
              {pack.mrp > pack.price && (
                <span className="tabular-nums ml-2 text-sm text-[#788780] line-through">
                  {STORE_CONFIG.currency}
                  {pack.mrp * qty}
                </span>
              )}
              <div className="text-[11px] text-[#52625B]">{pack.units}</div>
            </div>

            <div className="inline-flex h-10 items-center gap-1 rounded-full border border-[#DCE1DC] px-1">
              <button
                type="button"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
                aria-label="Decrease quantity"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F5F6F3]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="tabular-nums min-w-[22px] text-center text-sm font-semibold">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((n) => Math.min(10, n + 1))}
                aria-label="Increase quantity"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F5F6F3]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddPack(product, pack, qty);
                onClose();
              }}
              className="h-10 rounded-full bg-[#083324] px-5 text-sm font-semibold text-white hover:bg-[#0D4330]"
            >
              Add to bag
            </button>
          </div>

          {/* Pharmacist note */}
          <div className="mt-4 rounded-xl bg-[#F3F8F5] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#083324]">
              <ShieldCheck className="h-4 w-4 text-[#0F5132]" />
              Pharmacist guidance
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#3D4D46]">
              {product.pharmacistNote}
            </p>
            <p className="mt-2 text-xs text-[#52625B]">
              <strong className="text-[#101A16]">How to use:</strong> {product.howToUse}
            </p>
          </div>

          <ul className="mt-3 space-y-1 text-xs text-[#52625B]">
            {product.safetyWarnings.map((w) => (
              <li key={w} className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ModalShell>
  );
}

export function UploadRxModal({
  open,
  location,
  uploadedRx,
  onClose,
  onSubmitRx,
  onAdvanceStage,
  onClearRx,
}: {
  open: boolean;
  location: DeliveryLocation;
  uploadedRx: UploadedRx | null;
  onClose: () => void;
  onSubmitRx: (rx: UploadedRx) => void;
  onAdvanceStage: () => void;
  onClearRx: () => void;
}) {
  if (!open) return null;
  return (
    <ModalShell title="Upload prescription" onClose={onClose} maxWidth="max-w-lg">
      <RxUploaderPanel
        selectedLocation={location}
        uploadedRx={uploadedRx}
        onSubmitRx={onSubmitRx}
        onAdvanceStage={onAdvanceStage}
        onClearRx={onClearRx}
        compact
      />
    </ModalShell>
  );
}

export function LocationModal({
  open,
  locations,
  selectedId,
  onSelect,
  onClose,
}: {
  open: boolean;
  locations: DeliveryLocation[];
  selectedId: string;
  onSelect: (loc: DeliveryLocation) => void;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <ModalShell title="Select delivery location" onClose={onClose} maxWidth="max-w-md">
      <p className="text-sm text-[#52625B]">
        Delivery speeds and same-day express cutoffs update across the storefront.
      </p>
      <ul className="mt-4 space-y-2.5">
        {locations.map((loc) => {
          const active = loc.id === selectedId;
          return (
            <li key={loc.id}>
              <button
                type="button"
                onClick={() => {
                  onSelect(loc);
                  onClose();
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  active
                    ? 'border-[#083324] bg-[#F1F7F4]'
                    : 'border-[#DCE1DC] bg-white hover:border-[#083324]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MapPin
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-[#083324]' : 'text-[#788780]'
                    }`}
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#101A16]">
                      {loc.area}, {loc.city}
                    </div>
                    <div className="font-mono text-xs text-[#52625B]">
                      PIN {loc.pincode}
                    </div>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#E6F4EC] px-2.5 py-1 text-[11px] font-semibold text-[#0F5132]">
                  {loc.eta}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </ModalShell>
  );
}

export function ServiceBookingModal({
  service,
  onClose,
  onConfirmed,
}: {
  service: ClinicalService | null;
  onClose: () => void;
  onConfirmed: (title: string) => void;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState('Tomorrow · 09:00 AM');
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    setBooked(false);
  }, [service]);

  if (!service) return null;

  const slots = [
    'Today · 05:30 PM',
    'Tomorrow · 07:30 AM',
    'Tomorrow · 09:00 AM',
    'Tomorrow · 06:00 PM',
  ];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
    onConfirmed(service.title);
  };

  return (
    <ModalShell title={service.category} onClose={onClose} maxWidth="max-w-lg">
      {booked ? (
        <div className="py-6 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F4EC] text-[#0F5132]">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <h3 className="mt-4 text-xl font-bold text-[#101A16]">
            Slot requested
          </h3>
          <p className="mt-2 text-sm text-[#52625B]">
            {service.title} ({slot}). Our dispensary coordinator will call to confirm in this demo workflow.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 rounded-full bg-[#083324] px-6 py-2.5 text-sm font-semibold text-white"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleBook}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-[#0E5C40]">{service.number}</span>
              <h3 className="mt-1 text-xl font-bold text-[#101A16]">
                {service.title}
              </h3>
            </div>
            <span className="shrink-0 rounded-full bg-[#E6F4EC] px-3 py-1 text-xs font-semibold text-[#0F5132]">
              {service.feeLabel}
            </span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[#52625B]">
            {service.details}
          </p>

          <ul className="mt-4 space-y-1.5 rounded-2xl bg-[#F5F6F3] p-4 text-xs text-[#2E3C36]">
            {service.includedItems.map((it) => (
              <li key={it} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#0F5132]" />
                {it}
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101A16]">
              <Calendar className="h-3.5 w-3.5 text-[#083324]" />
              Preferred window
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {slots.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  className={`rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                    slot === s
                      ? 'border-[#083324] bg-[#083324] text-white'
                      : 'border-[#DCE1DC] bg-white text-[#101A16] hover:bg-[#F5F6F3]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-xl border border-[#DCE1DC] bg-[#F8F9F7] px-3.5 py-2.5 text-sm focus:border-[#083324] focus:bg-white focus:outline-none"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Mobile number"
              className="w-full rounded-xl border border-[#DCE1DC] bg-[#F8F9F7] px-3.5 py-2.5 text-sm focus:border-[#083324] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-full bg-[#083324] py-3 text-sm font-semibold text-white hover:bg-[#0D4330]"
          >
            Confirm demo booking
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function JournalModal({
  article,
  onClose,
}: {
  article: JournalArticle | null;
  onClose: () => void;
}) {
  if (!article) return null;
  return (
    <ModalShell title={`${article.category} · ${article.readTime}`} onClose={onClose} maxWidth="max-w-2xl">
      <div className="text-xs text-[#52625B]">
        {article.publishedDate} · Written by{' '}
        <strong className="text-[#101A16]">{article.author}</strong>, {article.authorRole}
      </div>
      <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.02em] text-[#101A16] sm:text-3xl">
        {article.title}
      </h3>
      <div className="mt-5 rounded-2xl border-l-4 border-[#0E5C40] bg-[#F3F8F5] p-4 text-sm font-medium leading-relaxed text-[#083324]">
        Key takeaway: {article.keyTakeaway}
      </div>
      <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#33423C]">
        {article.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
      <div className="mt-6 border-t border-[#ECEFEA] pt-4 text-xs text-[#52625B]">
        General dispensary guidance — always confirm dosage changes with your prescribing physician.
      </div>
    </ModalShell>
  );
}
