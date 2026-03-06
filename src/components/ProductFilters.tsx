import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { X } from 'lucide-react'

export interface FilterState {
  type: string
  brands: string[]
  capacities: string[]
  maxPrice: number
}

export const DEFAULT_FILTERS: FilterState = {
  type: 'todos',
  brands: [],
  capacities: [],
  maxPrice: 30000,
}

const BRANDS = [
  { key: 'rheem', label: 'Rheem' },
  { key: 'bosch', label: 'Bosch' },
  { key: 'ao-smith', label: 'A.O. Smith' },
  { key: 'rinnai', label: 'Rinnai' },
  { key: 'noritz', label: 'Noritz' },
  { key: 'bradford-white', label: 'Bradford White' },
  { key: 'hissuma', label: 'Hissuma' },
  { key: 'calorex', label: 'Calorex' },
]

const CAPACITIES = [
  { key: '80l', label: 'Hasta 80L' },
  { key: '100l', label: '100 Litros' },
  { key: '120l', label: '120 Litros' },
  { key: '150l', label: '150 Litros' },
  { key: '200l', label: '200 Litros' },
  { key: '250l', label: '250L o más' },
]

interface ProductFiltersProps {
  filters: FilterState
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>
  onClose?: () => void
  totalResults?: number
}

export const ProductFilters = ({ filters, setFilters, onClose, totalResults }: ProductFiltersProps) => {
  const toggleBrand = (brand: string) => {
    setFilters(f => ({
      ...f,
      brands: f.brands.includes(brand)
        ? f.brands.filter(b => b !== brand)
        : [...f.brands, brand],
    }))
  }

  const toggleCapacity = (capacity: string) => {
    setFilters(f => ({
      ...f,
      capacities: f.capacities.includes(capacity)
        ? f.capacities.filter(c => c !== capacity)
        : [...f.capacities, capacity],
    }))
  }

  const hasActiveFilters =
    filters.type !== 'todos' ||
    filters.brands.length > 0 ||
    filters.capacities.length > 0 ||
    filters.maxPrice < 30000

  const clearAll = () => setFilters(DEFAULT_FILTERS)

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-foreground text-base">Filtros</h3>
          {totalResults !== undefined && (
            <p className="text-xs text-muted-foreground mt-0.5">{totalResults} resultados</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="text-xs text-accent hover:text-accent/80 font-semibold flex items-center gap-1 transition-colors"
            >
              <X className="h-3 w-3" />
              Limpiar
            </button>
          )}
          {onClose && (
            <Button variant="ghost" size="sm" className="h-7 px-2" onClick={onClose}>
              Cerrar
            </Button>
          )}
        </div>
      </div>

      <Separator />

      {/* Brand Filter */}
      <div>
        <h4 className="font-semibold text-sm text-foreground mb-3">Marca</h4>
        <div className="space-y-2.5">
          {BRANDS.map(brand => (
            <label
              key={brand.key}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <Checkbox
                checked={filters.brands.includes(brand.key)}
                onCheckedChange={() => toggleBrand(brand.key)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                {brand.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      {/* Capacity Filter */}
      <div>
        <h4 className="font-semibold text-sm text-foreground mb-3">Capacidad</h4>
        <div className="space-y-2.5">
          {CAPACITIES.map(cap => (
            <label
              key={cap.key}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <Checkbox
                checked={filters.capacities.includes(cap.key)}
                onCheckedChange={() => toggleCapacity(cap.key)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                {cap.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-sm text-foreground mb-1">Precio máximo</h4>
        <p className="text-xs text-muted-foreground mb-3">
          Hasta{' '}
          <span className="text-accent font-bold text-sm">
            ${filters.maxPrice.toLocaleString('es-MX')}
          </span>
        </p>
        <Slider
          min={1000}
          max={30000}
          step={500}
          value={[filters.maxPrice]}
          onValueChange={([val]) => setFilters(f => ({ ...f, maxPrice: val }))}
          className="[&_[role=slider]]:bg-accent [&_[role=slider]]:border-accent [&_.range]:bg-accent"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>$1,000</span>
          <span>$30,000</span>
        </div>
      </div>
    </div>
  )
}