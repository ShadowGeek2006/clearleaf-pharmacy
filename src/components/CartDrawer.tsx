import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { CartItem, DeliveryLocation, UploadedRx } from '../types';
import { STORE_CONFIG } from '../data/storeData';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  location: DeliveryLocation;
  uploadedRx: UploadedRx | null;
  onClose: () => void;
  onUpdateQty: (productId: string, packId: string, delta: number) => void;
  onRemoveItem: (productId: string, packId: string) => void;
  onOpenRxModal: () => void;
  onCompleteOrder: (orderId: string) => void;
}

export function CartDrawer({
  open,
  items,
  location,
  uploadedRx,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOpenRxModal,
  onCompleteOrder,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);
  const mrpTotal = items.reduce((sum, it) => sum + it.unitMrp * it.quantity, 0);
  const mrpSavings = mrpTotal - subtotal;
  const codeDef = appliedCode ? STORE_CONFIG.demoCodes[appliedCode] : null;
  const promoDiscount = codeDef ? Math.round((subtotal * codeDef.discountPct) / 100) : 0;
  const afterDiscount = subtotal - promoDiscount;
  const deliveryFee =
    items.length === 0 || afterDiscount >= STORE_CONFIG.freeDeliveryThreshold
      ? 0
      : STORE_CONFIG.expressFee;
  const grandTotal = afterDiscount + deliveryFee;

  const freeProgress = Math.min(
    100,
    Math.round((afterDiscount / STORE_CONFIG.freeDeliveryThreshold) * 100)
  );
  const amountToFree = Math.max(0, STORE_CONFIG.freeDeliveryThreshold - afterDiscount);

  const hasRxItems = items.some((it) => it.productClass === 'Rx Required');
  const rxMissing = hasRxItems && !uploadedRx;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;
    if (STORE_CONFIG.demoCodes[cleaned]) {
      setAppliedCode(cleaned);
      setPromoError('');
    } else {
      setPromoError('Try FIRST15 or CARE10 in this demo.');
    }
  };

  const handleCheckout = () => {
    const id = `CL-${Math.floor(100000 + Math.random() * 899999)}`;
    setConfirmedOrderId(id);
    onCompleteOrder(id);
  };

  const handleDismiss = () => {
    setConfirmedOrderId(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="animate-fade-in fixed inset-0 bg-[#052217]/50 backdrop-blur-[2px]"
        onClick={handleDismiss}
      />

      <div className="animate-drawer-right relative flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DCE1DC] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#083324]" />
            <h2 className="text-lg font-bold tracking-[-0.02em] text-[#101A16]">
              Your bag
            </h2>
            {items.length > 0 && !confirmedOrderId && (
              <span className="tabular-nums rounded-full bg-[#ECEFEA] px-2.5 py-0.5 text-xs font-semibold text-[#101A16]">
                {items.reduce((s, it) => s + it.quantity, 0)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE1DC] text-[#52625B] hover:bg-[#F5F6F3] hover:text-[#101A16]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Confirmed Order State */}
        {confirmedOrderId ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F4EC] text-[#0F5132]">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <p className="mt-5 font-mono text-xs font-medium text-[#52625B]">
              DEMO ORDER · {confirmedOrderId}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#101A16]">
              Sent to the dispensary queue
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#52625B]">
              Our pharmacist checks every item before dispatch. Delivery estimate for{' '}
              <strong className="text-[#101A16]">{location.area}</strong>:{' '}
              {location.eta}.
            </p>
            <button
              type="button"
              onClick={handleDismiss}
              className="mt-7 rounded-full bg-[#083324] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D4330]"
            >
              Continue browsing
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F6F3] text-[#52625B]">
              <ShoppingBag className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-[#101A16]">
              Your bag is empty
            </h3>
            <p className="mt-1.5 max-w-xs text-sm text-[#52625B]">
              Browse everyday essentials or upload a prescription to have our pharmacist prepare your order.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={handleDismiss}
                className="rounded-full bg-[#083324] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D4330]"
              >
                Shop medicines
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRxModal();
                }}
                className="rounded-full border border-[#DCE1DC] px-5 py-2.5 text-sm font-semibold text-[#101A16] hover:bg-[#F5F6F3]"
              >
                Upload Rx
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Free delivery bar */}
            <div className="border-b border-[#ECEFEA] bg-[#F8F9F7] px-5 py-3">
              <div className="flex items-center justify-between text-xs font-medium text-[#101A16]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#0E5C40]" />
                  {amountToFree === 0
                    ? 'Free express delivery unlocked'
                    : `Add ${STORE_CONFIG.currency}${amountToFree} more for free delivery`}
                </span>
                <span className="tabular-nums text-[#52625B]">{location.eta}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#DCE1DC]">
                <div
                  className="h-full rounded-full bg-[#0E5C40] transition-all duration-300"
                  style={{ width: `${freeProgress}%` }}
                />
              </div>
            </div>

            {/* Rx Status Banner */}
            {rxMissing && (
              <div className="mx-5 mt-4 flex items-start gap-3 rounded-xl border border-[#F6D68B] bg-[#FEF3C7]/70 p-3.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#92400E]" />
                <div className="flex-1 text-xs leading-relaxed text-[#78350F]">
                  Your bag contains a prescription-only item. Attach a doctor’s note to proceed.
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenRxModal();
                    }}
                    className="mt-1.5 block font-semibold text-[#92400E] underline underline-offset-2"
                  >
                    Upload prescription now
                  </button>
                </div>
              </div>
            )}

            {uploadedRx && (
              <div className="mx-5 mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#BFE3CE] bg-[#E6F4EC] px-3.5 py-2.5 text-xs text-[#0F5132]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <FileText className="h-3.5 w-3.5" />
                  Attached: {uploadedRx.fileName}
                </span>
                <span className="font-mono text-[10px] font-medium">
                  {uploadedRx.id}
                </span>
              </div>
            )}

            {/* Item List */}
            <ul className="flex-1 divide-y divide-[#ECEFEA] overflow-y-auto px-5 py-2">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.packId}`}
                  className="flex gap-3.5 py-4"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E9E4] bg-[#EFEFE9]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span
                        className="text-[10px] font-mono font-semibold"
                        style={{ color: item.shelfAccent ?? '#083324' }}
                      >
                        {item.productClass === 'Rx Required' ? 'Rx' : 'DEV'}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[#101A16]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#52625B]">
                          {item.packLabel}
                          {item.productClass === 'Rx Required' ? ' · Rx' : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.packId)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-full p-1 text-[#788780] hover:bg-[#F5F6F3] hover:text-[#DC2626]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex h-8 items-center gap-1 rounded-full border border-[#DCE1DC] bg-[#F8F9F7] px-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.packId, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="tabular-nums min-w-[20px] text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.packId, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="tabular-nums text-right">
                        <span className="text-sm font-bold text-[#101A16]">
                          {STORE_CONFIG.currency}
                          {item.unitPrice * item.quantity}
                        </span>
                        {item.unitMrp > item.unitPrice && (
                          <span className="ml-1.5 text-xs text-[#788780] line-through">
                            {STORE_CONFIG.currency}
                            {item.unitMrp * item.quantity}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Footer Totals */}
            <div className="border-t border-[#DCE1DC] bg-[#F8F9F7] px-5 py-4">
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52625B]" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Coupon (FIRST15 or CARE10)"
                    className="w-full rounded-full border border-[#DCE1DC] bg-white py-2 pl-8 pr-3 text-xs text-[#101A16] placeholder:text-[#788780] focus:border-[#083324] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full border border-[#083324] bg-white px-4 py-2 text-xs font-semibold text-[#083324] hover:bg-[#083324] hover:text-white"
                >
                  Apply
                </button>
              </form>
              {promoError && (
                <p className="mt-1.5 text-xs text-[#B91C1C]">{promoError}</p>
              )}
              {codeDef && (
                <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-[#0F5132]">
                  <span>
                    {appliedCode}: {codeDef.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAppliedCode(null)}
                    className="underline"
                  >
                    Remove
                  </button>
                </div>
              )}

              <dl className="mt-4 space-y-1.5 text-xs">
                <div className="flex justify-between text-[#52625B]">
                  <dt>Items subtotal</dt>
                  <dd className="tabular-nums font-medium text-[#101A16]">
                    {STORE_CONFIG.currency}
                    {subtotal}
                  </dd>
                </div>
                {mrpSavings > 0 && (
                  <div className="flex justify-between text-[#0F5132]">
                    <dt>MRP savings</dt>
                    <dd className="tabular-nums font-medium">
                      −{STORE_CONFIG.currency}
                      {mrpSavings}
                    </dd>
                  </div>
                )}
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-[#0F5132]">
                    <dt>Coupon ({appliedCode})</dt>
                    <dd className="tabular-nums font-medium">
                      −{STORE_CONFIG.currency}
                      {promoDiscount}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between text-[#52625B]">
                  <dt>Express delivery</dt>
                  <dd className="tabular-nums font-medium text-[#101A16]">
                    {deliveryFee === 0
                      ? 'Free'
                      : `${STORE_CONFIG.currency}${deliveryFee}`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#DCE1DC] pt-2 text-sm font-bold text-[#101A16]">
                  <dt>Total payable</dt>
                  <dd className="tabular-nums">
                    {STORE_CONFIG.currency}
                    {grandTotal}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={rxMissing ? () => { onClose(); onOpenRxModal(); } : handleCheckout}
                className={`mt-4 w-full rounded-full py-3 text-sm font-bold transition-colors ${
                  rxMissing
                    ? 'bg-[#D4F24B] text-[#052217] hover:bg-[#C6E63A]'
                    : 'bg-[#083324] text-white hover:bg-[#0D4330]'
                }`}
              >
                {rxMissing ? 'Attach prescription to checkout' : 'Place demo order'}
              </button>
              <p className="mt-2 text-center text-[11px] text-[#6B7A73]">
                Simulated checkout — no payment is collected.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
