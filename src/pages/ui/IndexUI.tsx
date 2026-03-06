import { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EcommerceTemplate } from '@/templates/EcommerceTemplate';
import { ProductCard } from '@/components/ProductCard';
import { NewsletterSection } from '@/components/NewsletterSection';
import { HeroSection } from '@/components/HeroSection';
import { BrandShowcase } from '@/components/BrandShowcase';
import { ProductFilters, DEFAULT_FILTERS } from '@/components/ProductFilters';
import type { FilterState } from '@/components/ProductFilters';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SlidersHorizontal, X, Sun, Zap, Flame, RefreshCw, Droplets, LayoutGrid } from 'lucide-react';
import type { UseIndexLogicReturn } from '@/components/headless/HeadlessIndex';

/**
 * EDITABLE UI - IndexUI
 * AquaSol Homepage — Hero + Category filters + Sidebar filters + Product grid
 */

interface IndexUIProps {
  logic: UseIndexLogicReturn;
}

const PRODUCT_TYPES = [
  { key: 'todos', label: 'Todos', icon: LayoutGrid, color: 'hsl(215 72% 20%)' },
  { key: 'solar', label: 'Solar', icon: Sun, color: '#C96A00' },
  { key: 'electrico', label: 'Eléctrico', icon: Zap, color: '#1B6B9A' },
  { key: 'gas', label: 'Gas', icon: Flame, color: '#C13B2A' },
  { key: 'hibrido', label: 'Híbrido', icon: RefreshCw, color: '#1B6B3A' },
  { key: 'paso', label: 'Paso', icon: Droplets, color: '#1B4A8E' },
] as const;

const SORT_OPTIONS = [
  { value: 'default', label: 'Más relevantes' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'name', label: 'Nombre A-Z' },
];

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name';

export const IndexUI = ({ logic }: IndexUIProps) => {
  const { loading, filteredProducts, handleShowAllProducts } = logic;
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const urlType = searchParams.get('type') || '';

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Sync URL type param to filter
  useEffect(() => {
    const validTypes = ['solar', 'electrico', 'gas', 'hibrido', 'paso'];
    if (urlType && validTypes.includes(urlType)) {
      setFilters(f => ({ ...f, type: urlType }));
    }
  }, [urlType]);

  const handleTypeChange = useCallback((type: string) => {
    setFilters(f => ({ ...f, type }));
    handleShowAllProducts();
    // Scroll to products
    setTimeout(() => {
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, [handleShowAllProducts]);

  const clearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    handleShowAllProducts();
  }, [handleShowAllProducts]);

  // Apply all filters + sort
  const displayedProducts = useMemo(() => {
    let result = filteredProducts.filter(product => {
      const tags = product.tags || [];

      if (filters.type !== 'todos' && !tags.includes(filters.type)) return false;
      if (filters.brands.length > 0 && !filters.brands.some(b => tags.includes(b))) return false;
      if (filters.capacities.length > 0 && !filters.capacities.some(c => tags.includes(c))) return false;
      if (product.price > filters.maxPrice) return false;

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const searchable = [product.title, product.description || '', ...tags].join(' ').toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      return true;
    });

    // Sort
    switch (sortBy) {
      case 'price-asc': result = [...result].sort((a, b) => a.price - b.price); break;
      case 'price-desc': result = [...result].sort((a, b) => b.price - a.price); break;
      case 'name': result = [...result].sort((a, b) => a.title.localeCompare(b.title)); break;
    }

    return result;
  }, [filteredProducts, filters, sortBy, searchQuery]);

  const activeFilterCount =
    (filters.type !== 'todos' ? 1 : 0) +
    filters.brands.length +
    filters.capacities.length +
    (filters.maxPrice < 30000 ? 1 : 0);

  const getTypeCounts = useCallback(() => {
    const counts: Record<string, number> = {};
    for (const t of PRODUCT_TYPES) {
      if (t.key === 'todos') {
        counts[t.key] = filteredProducts.length;
      } else {
        counts[t.key] = filteredProducts.filter(p => p.tags?.includes(t.key)).length;
      }
    }
    return counts;
  }, [filteredProducts]);

  const typeCounts = getTypeCounts();

  const activeTypeConfig = PRODUCT_TYPES.find(t => t.key === filters.type);

  return (
    <EcommerceTemplate showCart={true} layout="full-width">

      {/* Hero */}
      <HeroSection onCTAClick={() => {
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
      }} />

      {/* Category Type Pills */}
      <section className="bg-background border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
            {PRODUCT_TYPES.map(t => {
              const Icon = t.icon;
              const isActive = filters.type === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => handleTypeChange(t.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 border ${
                    isActive
                      ? 'border-primary text-primary-foreground shadow-sm scale-105'
                      : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/60'
                  }`}
                  style={isActive ? { backgroundColor: 'hsl(215 72% 20%)' } : {}}
                  aria-pressed={isActive}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: isActive ? 'white' : t.color }} />
                  <span>{t.label}</span>
                  {!loading && (
                    <span className={`text-[11px] px-1.5 py-0.5 rounded-full font-semibold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                    }`}>
                      {typeCounts[t.key] ?? 0}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Showcase */}
      <BrandShowcase />

      {/* Products + Filter */}
      <section id="products" className="py-8 md:py-10 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Search result banner */}
          {searchQuery && (
            <div className="mb-6 flex items-center gap-3 bg-secondary rounded-xl px-4 py-3">
              <span className="text-foreground font-medium">
                Resultados para: <strong className="text-primary">"{searchQuery}"</strong>
              </span>
              <span className="text-muted-foreground text-sm">· {displayedProducts.length} productos</span>
            </div>
          )}

          {/* Section header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div>
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                {activeTypeConfig && activeTypeConfig.key !== 'todos' && (
                  <activeTypeConfig.icon className="h-5 w-5" style={{ color: activeTypeConfig.color }} />
                )}
                {filters.type === 'todos'
                  ? 'Todos los Calentadores'
                  : `Calentadores ${PRODUCT_TYPES.find(t => t.key === filters.type)?.label || ''}`
                }
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {loading ? 'Cargando catálogo...' : `${displayedProducts.length} productos disponibles`}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                  Limpiar filtros
                  {activeFilterCount > 0 && (
                    <span className="bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              )}

              {/* Sort */}
              <Select value={sortBy} onValueChange={v => setSortBy(v as SortOption)}>
                <SelectTrigger className="h-9 w-48 text-sm bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map(opt => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Mobile filter button */}
              <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="md:hidden h-9">
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filtros
                    {activeFilterCount > 0 && (
                      <span className="ml-1 bg-accent text-accent-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 pt-8">
                  <ProductFilters
                    filters={filters}
                    setFilters={setFilters}
                    onClose={() => setFiltersOpen(false)}
                    totalResults={displayedProducts.length}
                  />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Main content: sidebar + grid */}
          <div className="flex gap-8">

            {/* Desktop sidebar */}
            <aside className="hidden md:block w-56 flex-shrink-0">
              <div className="bg-card rounded-xl border border-border p-5 sticky top-20">
                <ProductFilters
                  filters={filters}
                  setFilters={setFilters}
                  totalResults={displayedProducts.length}
                />
              </div>
            </aside>

            {/* Product grid */}
            <div className="flex-1 min-w-0">
              {loading ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="bg-card rounded-xl border border-border overflow-hidden animate-pulse">
                      <div className="aspect-square bg-muted" />
                      <div className="p-4 space-y-2">
                        <div className="h-3 bg-muted rounded w-1/3" />
                        <div className="h-4 bg-muted rounded w-4/5" />
                        <div className="h-3 bg-muted rounded w-2/3" />
                        <div className="h-8 bg-muted rounded mt-3" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : displayedProducts.length > 0 ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                  {displayedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-card rounded-xl border border-border">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Sin resultados</h3>
                  <p className="text-muted-foreground mb-6 text-sm">
                    No encontramos calentadores con esos filtros.
                    <br />Intenta con otros criterios de búsqueda.
                  </p>
                  <Button onClick={clearFilters} className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8">
                    Ver todos los calentadores
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Value props strip */}
      <section className="py-10 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: '🚚', title: 'Envío gratis', desc: 'En compras +$3,000 a todo México' },
              { icon: '🛡️', title: 'Garantía oficial', desc: 'Respaldado por el fabricante' },
              { icon: '🔧', title: 'Instalación', desc: 'Técnicos certificados disponibles' },
              { icon: '📞', title: 'Asesoría gratis', desc: 'Expertos disponibles 9am-7pm' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <span className="text-3xl">{item.icon}</span>
                <h3 className="font-bold text-primary-foreground text-sm sm:text-base">{item.title}</h3>
                <p className="text-primary-foreground/60 text-xs leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSection />

    </EcommerceTemplate>
  );
};