import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, ShieldCheck } from 'lucide-react';
import { CLINICAL_EASE, Reveal } from './MotionPrimitives';
import { PackOption, Product } from '../types';
import { STORE_CONFIG } from '../data/storeData';

interface SpotlightSectionProps {
  product: Product;
  onAddPack: (product: Product, pack: PackOption, qty: number) => void;
  onOpenDetails: (product: Product) => void;
}

export function SpotlightSection({
  product,
  onAddPack,
  onOpenDetails,
}: SpotlightSectionProps) {
  const [selectedPackId, setSelectedPackId] = useState(
    product.packOptions[1]?.id ?? product.packOptions[0].id
  );
  const [qty, setQty] = useState(1);

  const selectedPack =
    product.packOptions.find((o) => o.id === selectedPackId) ??
    product.packOptions[0];
  const savings = selectedPack.mrp - selectedPack.price;

  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <section>
      <div className="relative overflow-hidden rounded-[28px] bg-[#083324] text-white">
        {/* Subtle decorative watermark inspired by editorial apothecary framing */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-4 top-2 select-none font-mono text-[120px] font-medium leading-none tracking-[-0.06em] text-white/[0.04] sm:text-[180px]"
        >
          001
        </span>

        <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          {/* Left: Editorial copy + clinical spec sheet + interactive pack toggles */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-[#D4F24B]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Pharmacist pick for everyday resilience
            </span>

            <h2 className="mt-5 max-w-xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
              {product.name}
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#CFE0D8] sm:text-base">
              {product.description}
            </p>

            {/* Hairline clinical metadata row */}
            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-y border-white/15 py-5 sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9BB4A8]">
                  Active
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">D3 2000 IU</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9BB4A8]">
                  Carrier
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">Olive oil</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9BB4A8]">
                  Class
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">
                  {product.productClass}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9BB4A8]">
                  Supply
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">
                  {selectedPack.units}
                </dd>
              </div>
            </dl>

            {/* Pack-size pill toggles */}
            <div className="mt-7">
              <div className="text-xs font-medium text-[#CFE0D8]">
                Select bottle size
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.packOptions.map((opt) => {
                  const active = opt.id === selectedPack.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedPackId(opt.id)}
                      className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? 'text-[#052217]'
                          : 'border border-white/20 bg-white/5 text-white hover:bg-white/12'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="spotlight-pack-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#D4F24B]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        {active && <Check className="h-3.5 w-3.5" />}
                        <span>{opt.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price + Stepper + Buy */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedPack.id}-${qty}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: CLINICAL_EASE }}
                    className="flex items-baseline gap-2.5"
                  >
                    <span className="tabular-nums text-3xl font-bold tracking-[-0.02em] text-white">
                      {STORE_CONFIG.currency}
                      {selectedPack.price * qty}
                    </span>
                    <span className="tabular-nums text-sm text-[#9BB4A8] line-through">
                      {STORE_CONFIG.currency}
                      {selectedPack.mrp * qty}
                    </span>
                  </motion.div>
                </AnimatePresence>
                {savings > 0 && (
                  <p className="tabular-nums mt-0.5 text-xs font-medium text-[#D4F24B]">
                    Saving {STORE_CONFIG.currency}
                    {savings * qty} on this pack
                  </p>
                )}
              </div>

              <div className="inline-flex h-12 items-center gap-1 rounded-full border border-white/20 bg-white/8 px-2">
                <button
                  type="button"
                  onClick={() => setQty((n) => Math.max(1, n - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="tabular-nums min-w-[26px] text-center text-sm font-semibold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((n) => Math.min(10, n + 1))}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddPack(product, selectedPack, qty);
                  setQty(1);
                }}
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#D4F24B] px-6 text-sm font-bold text-[#052217] transition-colors hover:bg-[#C6E63A]"
              >
                Add to bag
              </button>

              <button
                type="button"
                onClick={() => onOpenDetails(product)}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Pharmacist note
              </button>
            </div>
          </div>

          {/* Right: Framed packshot with viewfinder corner crop marks */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[390px] p-4">
              {/* Subtle corner viewfinder marks */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[#D4F24B]/70"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[#D4F24B]/70"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#D4F24B]/70"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#D4F24B]/70"
              />

              <div className="overflow-hidden rounded-2xl bg-[#F4F5F0] shadow-2xl shadow-black/25">
                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-[#9BB4A8]">
                <span>NO. {product.sku}</span>
                <span>BATCH VERIFIED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>
    </Reveal>
  );
}
