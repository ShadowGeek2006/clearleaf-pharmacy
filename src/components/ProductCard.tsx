import { Minus, Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { STORE_CONFIG } from '../data/storeData';

interface ProductCardProps {
  product: Product;
  cartQty: number;
  onQuickView: (product: Product) => void;
  onAdd: (product: Product) => void;
  onUpdateQty: (product: Product, delta: number) => void;
}

export function ProductCard({
  product,
  cartQty,
  onQuickView,
  onAdd,
  onUpdateQty,
}: ProductCardProps) {
  const discountPct = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  const badgeStyles =
    product.productClass === 'Rx Required'
      ? 'bg-[#FEF3C7] text-[#92400E]'
      : product.productClass === 'Device'
      ? 'bg-[#E8F1FB] text-[#1E4D7B]'
      : 'bg-[#E6F4EC] text-[#0F5132]';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE1DC] bg-white transition-colors hover:border-[#083324]/35">
      {/* Studio Packshot Well */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#EFEFE9]">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="block h-full w-full text-left focus-visible:outline-offset-[-4px]"
          aria-label={`View details for ${product.name}`}
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            /* Refined Swiss-apothecary shelf box card for Rx/Device items without studio photography */
            <div className="flex h-full w-full items-center justify-center bg-[#F2F3EE] p-7">
              <div className="relative flex h-full w-full max-w-[220px] flex-col justify-between overflow-hidden rounded-md border border-[#D4DAD4] bg-white p-5 shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
                <div
                  className="absolute left-0 right-0 top-0 h-2"
                  style={{ backgroundColor: product.shelfAccent ?? '#083324' }}
                />
                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="truncate font-mono text-[10px] font-medium tracking-wider text-[#52625B]">
                    {product.brand.toUpperCase()}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] font-medium text-[#52625B]">
                    {product.sku}
                  </span>
                </div>

                <div>
                  <div className="text-[17px] font-bold leading-snug tracking-[-0.02em] text-[#101A16]">
                    {product.name}
                  </div>
                  <div className="mt-1.5 text-xs font-medium text-[#52625B]">
                    {product.activeSalt}
                  </div>
                </div>

                <div className="border-t border-[#E6EAE6] pt-2.5">
                  <div className="font-mono text-[10px] leading-snug text-[#52625B]">
                    {product.formLabel ?? product.packSize}
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-[#101A16]">
                    {product.packSize}
                  </div>
                </div>
              </div>
            </div>
          )}
        </button>

        {/* Quiet Corner Badges */}
        <span
          className={`pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold ${badgeStyles}`}
        >
          {product.productClass === 'Rx Required' ? 'Prescription' : product.productClass}
        </span>
        {discountPct > 0 && (
          <span className="tabular-nums pointer-events-none absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#083324] shadow-xs">
            Save {discountPct}%
          </span>
        )}
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#52625B]">
          <span className="font-mono text-[11px]">{product.sku}</span>
          <span className="tabular-nums inline-flex items-center gap-1 font-medium text-[#101A16]">
            <Star className="h-3.5 w-3.5 fill-[#0E5C40] text-[#0E5C40]" />
            {product.rating.toFixed(1)}
            <span className="text-[#52625B]">({product.reviewCount})</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-2 text-left"
        >
          <h3 className="text-[16px] font-bold leading-snug tracking-[-0.015em] text-[#101A16] transition-colors group-hover:text-[#083324]">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 text-xs leading-relaxed text-[#52625B]">
          {product.activeSalt}
        </p>
        <p className="mt-0.5 text-xs font-medium text-[#3D4D46]">
          {product.packSize}
        </p>

        {/* Price + Action Row */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="tabular-nums text-[20px] font-bold tracking-[-0.02em] text-[#101A16]">
                {STORE_CONFIG.currency}
                {product.price}
              </span>
              {product.mrp > product.price && (
                <span className="tabular-nums text-xs text-[#6B7A73] line-through">
                  {STORE_CONFIG.currency}
                  {product.mrp}
                </span>
              )}
            </div>
          </div>

          {cartQty > 0 ? (
            <div className="inline-flex h-10 items-center gap-1 rounded-full bg-[#083324] px-1.5 text-white">
              <button
                type="button"
                onClick={() => onUpdateQty(product, -1)}
                aria-label={`Remove one ${product.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/15"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="tabular-nums min-w-[22px] text-center text-sm font-semibold">
                {cartQty}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(product, 1)}
                aria-label={`Add one more ${product.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/15"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAdd(product)}
              className="inline-flex h-10 items-center justify-center rounded-full border border-[#083324] bg-white px-4 text-sm font-semibold text-[#083324] transition-colors hover:bg-[#083324] hover:text-white"
            >
              Add to bag
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
