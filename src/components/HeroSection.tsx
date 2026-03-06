import { Button } from '@/components/ui/button'
import { ArrowRight, Phone, ShieldCheck, Zap } from 'lucide-react'

interface HeroSectionProps {
  onCTAClick?: () => void
}

export const HeroSection = ({ onCTAClick }: HeroSectionProps) => {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: '560px' }}>
      {/* Background image */}
      <img
        src="/hero.jpg"
        alt="Instalación de calentador solar en azotea mexicana — AquaSol"
        className="absolute inset-0 w-full h-full object-cover object-center"
        fetchPriority="high"
        decoding="sync"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Bottom fade to background */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex items-center min-h-[560px]">
        <div className="max-w-2xl animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-sm font-semibold mb-5 shadow-md">
            <span className="text-base">⭐</span>
            <span>La tienda de calentadores más completa de México</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance mb-5" style={{ color: 'hsl(0 0% 100%)' }}>
            Agua caliente todo el año,{' '}
            <span style={{ color: 'hsl(32 98% 65%)' }}>a tu medida</span>
          </h1>

          <p className="text-lg mb-8 max-w-xl" style={{ color: 'hsl(0 0% 100% / 0.8)' }}>
            Solar, eléctrico, gas e híbrido. Más de 500 modelos de las mejores marcas mundiales, con asesoría experta y envío a todo México.
          </p>

          {/* Stats row */}
          <div className="flex items-center gap-8 mb-8">
            {[
              { value: '500+', label: 'Modelos' },
              { value: '50+', label: 'Marcas' },
              { value: '24h', label: 'Envío' },
              { value: '5★', label: 'Calificación' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold" style={{ color: 'hsl(0 0% 100%)' }}>
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm" style={{ color: 'hsl(0 0% 100% / 0.55)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-8">
            <Button
              size="lg"
              onClick={onCTAClick}
              className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 h-12 font-semibold shadow-lg"
            >
              Ver todos los productos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              onClick={onCTAClick}
              className="rounded-full px-8 h-12 border font-medium"
              style={{
                borderColor: 'hsl(0 0% 100% / 0.4)',
                background: 'hsl(0 0% 100% / 0.08)',
                color: 'hsl(0 0% 100%)',
              }}
            >
              <Phone className="mr-2 h-4 w-4" />
              Asesoría gratuita
            </Button>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap gap-4">
            {[
              { icon: ShieldCheck, text: 'Garantía de fábrica' },
              { icon: Zap, text: 'Instalación certificada' },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-1.5" style={{ color: 'hsl(0 0% 100% / 0.65)' }}>
                <Icon className="h-3.5 w-3.5" />
                <span className="text-xs">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}