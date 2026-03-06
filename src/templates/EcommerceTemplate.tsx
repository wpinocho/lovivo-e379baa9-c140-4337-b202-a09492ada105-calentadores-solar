import { ReactNode, useState } from 'react'
import { PageTemplate } from './PageTemplate'
import { BrandLogoLeft } from '@/components/BrandLogoLeft'
import { SocialLinks } from '@/components/SocialLinks'
import { FloatingCart } from '@/components/FloatingCart'
import { ProfileMenu } from '@/components/ProfileMenu'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Search, Truck, Phone } from 'lucide-react'
import { useCartUISafe } from '@/components/CartProvider'
import { useCart } from '@/contexts/CartContext'
import { ScrollLink } from '@/components/ScrollLink'

/**
 * EDITABLE TEMPLATE - EcommerceTemplate
 * AquaSol — Dark navy header, full-width layout.
 */

interface EcommerceTemplateProps {
  children: ReactNode
  pageTitle?: string
  showCart?: boolean
  className?: string
  headerClassName?: string
  footerClassName?: string
  layout?: 'default' | 'full-width' | 'centered'
  hideFloatingCartOnMobile?: boolean
}

const NAV_LINKS = [
  { label: '☀️ Solar', href: '/?type=solar' },
  { label: '⚡ Eléctrico', href: '/?type=electrico' },
  { label: '🔥 Gas', href: '/?type=gas' },
  { label: '🔄 Híbrido', href: '/?type=hibrido' },
  { label: '💧 Paso', href: '/?type=paso' },
  { label: 'Blog', href: '/blog' },
]

export const EcommerceTemplate = ({
  children,
  pageTitle,
  showCart = true,
  className,
  headerClassName,
  footerClassName,
  layout = 'full-width',
  hideFloatingCartOnMobile = false
}: EcommerceTemplateProps) => {
  const cartUI = useCartUISafe()
  const openCart = cartUI?.openCart ?? (() => {})
  const { getTotalItems } = useCart()
  const totalItems = getTotalItems()
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = searchValue.trim()
    if (q) {
      navigate(`/?q=${encodeURIComponent(q)}`)
    }
  }

  const header = (
    <div className={`brand-header-gradient text-primary-foreground shadow-lg ${headerClassName || ''}`}>
      {/* Top bar: trust signal */}
      <div className="bg-primary/80 text-primary-foreground/80 text-xs text-center py-1.5 px-4 hidden md:block">
        🚚 &nbsp;Envío gratis en compras mayores a $3,000 &nbsp;·&nbsp; 📞 &nbsp;Atención al cliente: <strong>800 000 0000</strong> &nbsp;·&nbsp; ✅ &nbsp;Garantía de fábrica
      </div>

      {/* Main header row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 h-16">
          {/* Logo */}
          <BrandLogoLeft />

          {/* Search bar — centered, prominent */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-auto hidden md:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-foreground/40 pointer-events-none" />
              <input
                type="text"
                value={searchValue}
                onChange={e => setSearchValue(e.target.value)}
                placeholder="Buscar calentadores, marcas, modelos..."
                className="w-full h-10 pl-10 pr-14 rounded-full bg-white/12 border border-white/20 text-primary-foreground placeholder:text-primary-foreground/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60 focus:bg-white/16 transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-accent hover:bg-accent/90 text-accent-foreground h-7 px-3 rounded-full text-xs font-semibold transition-colors"
              >
                Buscar
              </button>
            </div>
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-1 ml-auto md:ml-0">
            <div className="hidden lg:flex items-center gap-1.5 text-primary-foreground/70 text-xs mr-2 border-r border-white/20 pr-4">
              <Truck className="h-3.5 w-3.5" />
              <span>Envío a todo México</span>
            </div>
            <ProfileMenu />
            {showCart && (
              <Button
                variant="ghost"
                size="icon"
                onClick={openCart}
                className="relative text-primary-foreground hover:bg-white/10"
                aria-label="Ver carrito"
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-sm">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Mobile search */}
        <form onSubmit={handleSearch} className="pb-3 md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-foreground/40 pointer-events-none" />
            <input
              type="text"
              value={searchValue}
              onChange={e => setSearchValue(e.target.value)}
              placeholder="Buscar calentadores..."
              className="w-full h-9 pl-9 pr-4 rounded-full bg-white/12 border border-white/20 text-primary-foreground placeholder:text-primary-foreground/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60 transition-all"
            />
          </div>
        </form>
      </div>

      {/* Navigation strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 h-10 overflow-x-auto scrollbar-hide" aria-label="Categorías">
            <Link
              to="/"
              className="px-3 py-1.5 text-sm text-primary-foreground/75 hover:text-primary-foreground hover:bg-white/10 rounded-md transition-colors whitespace-nowrap font-medium"
            >
              Todos
            </Link>
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="px-3 py-1.5 text-sm text-primary-foreground/75 hover:text-primary-foreground hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Page Title */}
      {pageTitle && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <h1 className="text-2xl font-bold text-primary-foreground">{pageTitle}</h1>
        </div>
      )}
    </div>
  )

  const footer = (
    <div className={`brand-header-gradient text-primary-foreground py-12 ${footerClassName || ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <BrandLogoLeft />
            <p className="mt-4 text-primary-foreground/65 text-sm leading-relaxed max-w-xs">
              La tienda de calentadores de agua más completa de México. Solar, eléctrico, gas e híbrido — más de 500 modelos de las mejores marcas.
            </p>
            <div className="mt-4">
              <SocialLinks />
            </div>
          </div>

          {/* Productos */}
          <div>
            <h3 className="font-semibold mb-4 text-primary-foreground text-sm uppercase tracking-wider">Productos</h3>
            <div className="space-y-2">
              {[
                { label: 'Calentadores Solares', href: '/?type=solar' },
                { label: 'Calentadores Eléctricos', href: '/?type=electrico' },
                { label: 'Calentadores de Gas', href: '/?type=gas' },
                { label: 'Calentadores Híbridos', href: '/?type=hibrido' },
                { label: 'Calentadores de Paso', href: '/?type=paso' },
              ].map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block text-primary-foreground/65 hover:text-primary-foreground transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="font-semibold mb-4 text-primary-foreground text-sm uppercase tracking-wider">Empresa</h3>
            <div className="space-y-2">
              {[
                { label: 'Inicio', href: '/' },
                { label: 'Blog', href: '/blog' },
                { label: 'Mis Pedidos', href: '/mis-pedidos' },
              ].map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block text-primary-foreground/65 hover:text-primary-foreground transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-2 text-primary-foreground/65 text-sm mt-3 pt-3 border-t border-white/10">
                <Phone className="h-3.5 w-3.5 flex-shrink-0" />
                <span>800 000 0000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-primary-foreground/50 text-sm">
            &copy; 2025 AquaSol. Todos los derechos reservados.
          </p>
          <p className="text-primary-foreground/40 text-xs">
            Calentadores de Agua Premium · Envío a todo México
          </p>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <PageTemplate
        header={header}
        footer={footer}
        className={className}
        layout={layout}
      >
        {children}
      </PageTemplate>
      
      {showCart && <FloatingCart hideOnMobile={hideFloatingCartOnMobile} />}
    </>
  )
}