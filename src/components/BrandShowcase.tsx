interface Brand {
  name: string
  color: string
  bg: string
}

const BRANDS: Brand[] = [
  { name: 'Rheem', color: '#003087', bg: '#EEF2FF' },
  { name: 'Bosch', color: '#BD0811', bg: '#FFF1F1' },
  { name: 'A.O. Smith', color: '#005BAA', bg: '#EFF6FF' },
  { name: 'Rinnai', color: '#1B3A8E', bg: '#EEF2FF' },
  { name: 'Noritz', color: '#1a4a7c', bg: '#EFF6FF' },
  { name: 'Bradford White', color: '#C62828', bg: '#FFF1F1' },
  { name: 'Hissuma', color: '#C96A00', bg: '#FFF7ED' },
  { name: 'Calorex', color: '#1B6B3A', bg: '#F0FDF4' },
]

export const BrandShowcase = () => {
  return (
    <section className="py-8 bg-muted/40 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest text-center mb-5">
          Distribuidores autorizados de las mejores marcas del mundo
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {BRANDS.map(brand => (
            <div
              key={brand.name}
              className="flex items-center justify-center px-5 py-2.5 rounded-lg border border-border shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
              style={{ backgroundColor: brand.bg }}
            >
              <span
                className="text-sm font-bold tracking-tight select-none"
                style={{ color: brand.color }}
              >
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}