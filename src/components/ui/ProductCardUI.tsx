import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { HeadlessProductCard } from "@/components/headless/HeadlessProductCard"
import { PriceRuleBadge } from "@/components/ui/PriceRuleBadge"
import { usePriceRules } from "@/hooks/usePriceRules"
import type { Product } from "@/lib/supabase"
import { Sun, Zap, Flame, RefreshCw, Droplets, ShoppingCart } from "lucide-react"

/**
 * EDITABLE UI COMPONENT - ProductCardUI (AquaSol)
 * Enhanced with brand badge, type chip, capacity info.
 */

interface ProductCardUIProps {
  product: Product
}

// Brand display names
const BRAND_LABELS: Record<string, string> = {
  'rheem': 'Rheem',
  'bosch': 'Bosch',
  'ao-smith': 'A.O. Smith',
  'rinnai': 'Rinnai',
  'noritz': 'Noritz',
  'bradford-white': 'Bradford White',
  'hissuma': 'Hissuma',
  'calorex': 'Calorex',
}

// Type display config
const TYPE_CONFIG: Record<string, { label: string; Icon: React.FC<{ className?: string }>; color: string; bg: string }> = {
  'solar': { label: 'Solar', Icon: Sun, color: 'text-amber-700', bg: 'bg-amber-50' },
  'electrico': { label: 'Eléctrico', Icon: Zap, color: 'text-blue-700', bg: 'bg-blue-50' },
  'gas': { label: 'Gas', Icon: Flame, color: 'text-red-700', bg: 'bg-red-50' },
  'hibrido': { label: 'Híbrido', Icon: RefreshCw, color: 'text-green-700', bg: 'bg-green-50' },
  'paso': { label: 'Paso', Icon: Droplets, color: 'text-cyan-700', bg: 'bg-cyan-50' },
}

const TYPE_KEYS = Object.keys(TYPE_CONFIG)
const BRAND_KEYS = Object.keys(BRAND_LABELS)

export const ProductCardUI = ({ product }: ProductCardUIProps) => {
  const { getRulesForProduct } = usePriceRules()
  const productRules = getRulesForProduct(product.id)

  const tags = product.tags || []
  const typeKey = tags.find(t => TYPE_KEYS.includes(t))
  const brandKey = tags.find(t => BRAND_KEYS.includes(t))
  const capacityTag = tags.find(t => /^\d+l$/.test(t))
  const isInstantaneo = tags.includes('instantaneo') || tags.includes('paso')

  const typeConfig = typeKey ? TYPE_CONFIG[typeKey] : null
  const brandLabel = brandKey ? BRAND_LABELS[brandKey] : null

  const capacityLabel = capacityTag
    ? isInstantaneo
      ? null // tankless — no capacity label
      : `${capacityTag.replace('l', '')} L`
    : null

  return (
    <HeadlessProductCard product={product}>
      {(logic) => (
        <Card className="bg-card border border-border overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
          <CardContent className="p-0">
            {/* Product image */}
            <Link to={`/productos/${logic.product.slug}`} className="block relative">
              <div
                className="bg-muted overflow-hidden relative"
                style={{ aspectRatio: '1/1' }}
              >
                {(logic.matchingVariant?.image || (logic.product.images && logic.product.images.length > 0)) ? (
                  <>
                    <img
                      src={logic.matchingVariant?.image_urls?.[0] || (logic.matchingVariant?.image as string) || logic.product.images![0]}
                      alt={logic.product.title}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-contain p-4 transition-all duration-300 group-hover:scale-105 ${
                        logic.product.images && logic.product.images.length > 1 && !logic.matchingVariant?.image
                          ? 'group-hover:opacity-0'
                          : ''
                      }`}
                    />
                    {logic.product.images && logic.product.images.length > 1 && !logic.matchingVariant?.image && (
                      <img
                        src={logic.product.images[1]}
                        alt={`${logic.product.title} vista alternativa`}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-contain p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    )}
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                    Sin imagen
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {logic.discountPercentage && (
                    <span className="bg-destructive text-destructive-foreground text-[10px] px-1.5 py-0.5 rounded font-bold shadow-sm">
                      -{logic.discountPercentage}%
                    </span>
                  )}
                  {!logic.inStock && (
                    <span className="bg-muted text-muted-foreground text-[10px] px-1.5 py-0.5 rounded font-medium">
                      Agotado
                    </span>
                  )}
                  {productRules.filter(r => r.rule_type === 'volume' || r.rule_type === 'bogo').slice(0, 1).map(rule => (
                    <PriceRuleBadge key={rule.id} rule={rule} />
                  ))}
                </div>

                {/* Type badge - top right */}
                {typeConfig && (
                  <div className={`absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeConfig.bg} ${typeConfig.color}`}>
                    <typeConfig.Icon className="h-2.5 w-2.5" />
                    {typeConfig.label}
                  </div>
                )}
              </div>
            </Link>

            {/* Product info */}
            <div className="p-3 sm:p-4">
              {/* Brand + Capacity row */}
              <div className="flex items-center justify-between mb-1.5">
                {brandLabel ? (
                  <span className="text-xs font-bold text-primary/80 uppercase tracking-wide">
                    {brandLabel}
                  </span>
                ) : <span />}
                {capacityLabel && (
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full font-medium">
                    {capacityLabel}
                  </span>
                )}
              </div>

              {/* Title */}
              <Link to={`/productos/${logic.product.slug}`}>
                <h3 className="text-foreground font-semibold text-sm leading-tight line-clamp-2 mb-2 hover:text-primary transition-colors">
                  {logic.product.title}
                </h3>
              </Link>

              {/* Variant options */}
              {logic.hasVariants && logic.options && (
                <div className="mb-3 space-y-1.5">
                  {logic.options.map((opt) => (
                    <div key={opt.id}>
                      <div className="flex flex-wrap gap-1">
                        {opt.values.filter(val => logic.isOptionValueAvailable(opt.name, val)).map((val) => {
                          const isSelected = logic.selected[opt.name] === val;
                          const swatch = opt.name.toLowerCase() === 'color' ? opt.swatches?.[val] : undefined;

                          if (swatch) {
                            return (
                              <button
                                key={val}
                                type="button"
                                onClick={() => logic.handleOptionChange(opt.name, val)}
                                title={`${opt.name}: ${val}`}
                                className={`h-5 w-5 rounded-full border-2 transition-all ${isSelected ? 'border-primary scale-110' : 'border-border'}`}
                                style={{ backgroundColor: swatch }}
                                aria-label={`${opt.name}: ${val}`}
                              />
                            );
                          }
                          return (
                            <button
                              key={val}
                              type="button"
                              onClick={() => logic.handleOptionChange(opt.name, val)}
                              className={`border rounded px-1.5 py-0.5 text-[11px] font-medium transition-all ${
                                isSelected
                                  ? 'border-primary bg-primary text-primary-foreground'
                                  : 'border-border bg-card text-foreground hover:border-primary/50'
                              }`}
                              aria-pressed={isSelected}
                            >
                              {val}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Price + CTA */}
              <div className="flex items-center justify-between mt-3">
                <div>
                  <div className="font-bold text-foreground text-base">
                    {logic.formatMoney(logic.currentPrice)}
                  </div>
                  {logic.currentCompareAt && logic.currentCompareAt > logic.currentPrice && (
                    <div className="text-muted-foreground text-xs line-through leading-none">
                      {logic.formatMoney(logic.currentCompareAt)}
                    </div>
                  )}
                </div>

                <Button
                  size="sm"
                  onClick={() => {
                    logic.onAddToCartSuccess();
                    logic.handleAddToCart();
                  }}
                  disabled={!logic.canAddToCart}
                  className="h-8 px-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full text-xs font-semibold disabled:opacity-50 transition-all"
                >
                  <ShoppingCart className="h-3 w-3 mr-1.5" />
                  {logic.inStock ? 'Agregar' : 'Agotado'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </HeadlessProductCard>
  );
};