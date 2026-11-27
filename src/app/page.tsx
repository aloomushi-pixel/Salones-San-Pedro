import Image from "next/image";
import Precotizador from "../components/Precotizador";
import TestimoniosCarousel from "../components/TestimoniosCarousel";
import GaleriaSection from "../components/GaleriaSection";
import TikTokVideos from "../components/TikTokVideos";
import Header from "../components/Header";
import MenuTinderCards from "../components/MenuTinderCards";
import ExperienciasCarousel from "../components/ExperienciasCarousel";
import TrackedLink from "../components/TrackedLink";
import LegalModals from "../components/LegalModals";
import PaquetesInteractiveSection from "../components/PaquetesInteractiveSection";
import StickyPriceCompareBar from "../components/StickyPriceCompareBar";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section id="inicio" data-ux-section="inicio" className="relative min-h-screen pt-16 pb-10 lg:pt-20 lg:pb-12 w-full flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <Image
              className="object-cover"
              alt="Instalación de gala en Salón Diamante"
              src="/hero_bg.jpg"
              fill
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 hero-gradient"></div>
          </div>
          
          <div className="relative z-10 w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pt-2 lg:pt-4">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center lg:items-start justify-between">
              {/* Columna Izquierda: H1 + Texto, Píldoras Interactivas de Confianza y CTA (Alinea el Precotizador al tope en laptops 1366x768 / 1352x636 como ses_ujujf_730usqf2) */}
              <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 lg:space-y-5 pt-1">
                <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl text-surface-container-lowest text-center lg:text-left drop-shadow-xl font-bold leading-tight">
                  <TrackedLink
                    eventType="hero_click"
                    source="h1_headline_precotizador"
                    href="#precotizador"
                    className="hover:text-primary transition-colors"
                  >
                    Salón de eventos en Gustavo A. Madero - CDMX San Pedro Plus
                  </TrackedLink>
                </h1>

                <p className="font-body-lg text-base sm:text-xl md:text-2xl text-surface-variant max-w-xl drop-shadow-md leading-relaxed">
                  Ahora puedes celebrar tu Boda, XV Años, Graduación o Evento Empresarial de{' '}
                  <a href="#precotizador" className="font-bold text-surface-container-lowest underline decoration-primary/60 underline-offset-4 hover:text-primary transition-colors">
                    100 a 300 personas
                  </a>{' '}
                  en nuestros salones climatizados{' '}
                  <a href="#galeria" className="font-bold text-surface-container-lowest underline decoration-primary/60 underline-offset-4 hover:text-primary transition-colors">
                    Diamante y Platino
                  </a>{' '}
                  (Col. San Pedro el Chico, GAM) con paquetes Todo Incluido desde{' '}
                  <a href="#precotizador" className="font-bold text-primary hover:underline underline-offset-4">
                    $530 MXN p/p
                  </a>{' '}
                  y descorche libre.
                </p>

                {/* Píldoras Interactivas con Prueba Real Temprana (Test 5 Segundos SKILL SEO JRGC 202611) */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-2 max-w-xl">
                  <TrackedLink
                    eventType="hero_click"
                    source="badge_google_49_reviews"
                    href="#testimonios"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-primary hover:text-on-primary text-surface-container-lowest text-xs font-semibold border border-primary/40 backdrop-blur-xs transition-colors"
                  >
                    <span data-ux-decorative="true" className="text-primary font-bold">★ 4.9</span>
                    <span>Google Maps (350+ eventos)</span>
                  </TrackedLink>
                  <TrackedLink
                    eventType="hero_click"
                    source="badge_aforo_50_400"
                    href="#precotizador"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 hover:bg-primary hover:text-on-primary text-surface-container-lowest text-xs font-semibold border border-white/20 backdrop-blur-xs transition-colors"
                  >
                    <span data-ux-decorative="true" className="text-primary font-bold">✓</span>
                    <span>100 a 300 pers. • Descorche Libre $0</span>
                  </TrackedLink>
                  <TrackedLink
                    eventType="hero_click"
                    source="badge_salones_diamante_platino"
                    href="#galeria"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 hover:bg-primary hover:text-on-primary text-surface-container-lowest text-xs font-semibold border border-white/20 backdrop-blur-xs transition-colors"
                  >
                    <span data-ux-decorative="true" className="text-primary font-bold">✓</span>
                    <span>Salones Diamante y Platino</span>
                  </TrackedLink>
                  <TrackedLink
                    eventType="hero_click"
                    source="badge_ubicacion_gam"
                    href="#ubicacion"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 hover:bg-primary hover:text-on-primary text-surface-container-lowest text-xs font-semibold border border-white/20 backdrop-blur-xs transition-colors"
                  >
                    <span data-ux-decorative="true" className="text-primary font-bold">📍</span>
                    <span>Norte 84 #6507, San Pedro el Chico GAM</span>
                  </TrackedLink>
                </div>

                <div className="flex flex-wrap gap-3 w-full sm:w-auto justify-center lg:justify-start">
                  <TrackedLink eventType="hero_click" source="ver_precios" className="flex-1 sm:flex-initial bg-primary-container text-on-primary-container px-5 sm:px-7 py-3.5 sm:py-4 font-bold tracking-wider rounded-xl hover:scale-105 transition-transform uppercase text-center text-xs sm:text-sm shadow-lg" href="#paquetes">
                    VER PRECIOS
                  </TrackedLink>
                  <TrackedLink eventType="hero_click" source="ver_galeria" className="flex-1 sm:flex-initial border-2 border-surface-container-lowest text-surface-container-lowest px-5 sm:px-7 py-3.5 sm:py-4 font-bold tracking-wider rounded-xl hover:bg-surface-container-lowest hover:text-primary transition-all uppercase text-center text-xs sm:text-sm backdrop-blur-sm shadow-lg" href="#galeria">
                    VER GALERÍA
                  </TrackedLink>
                  <TrackedLink eventType="hero_click" source="ver_videos_reales_hero" className="w-full sm:w-auto border border-primary/60 bg-black/65 text-primary hover:bg-primary hover:text-on-primary px-5 py-3.5 sm:py-4 font-bold tracking-wider rounded-xl transition-all uppercase text-center text-xs sm:text-sm backdrop-blur-sm shadow-lg" href="#tiktok-videos">
                    🎬 VER VIDEOS REALES
                  </TrackedLink>
                </div>
              </div>

              {/* Columna Derecha: Precotizador con Observador de Intersección Propio */}
              <div id="precotizador-hero" className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                <div className="w-full max-w-xl">
                  <Precotizador />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección Paquetes Interactivos + Banda Superior de Confianza Google y Ubicación GAM (~25% Scroll) */}
        <PaquetesInteractiveSection />

        {/* Sección Galería con Lightbox a Pantalla Completa y Swipe Táctil */}
        <section data-ux-section="galeria" className="py-section-gap bg-surface-container-lowest" id="galeria">
          <GaleriaSection />
        </section>

        {/* Sección TikTok Videos */}
        <section data-ux-section="tiktok-videos" className="py-section-gap bg-surface-container-low border-t border-b border-outline-variant/30" id="tiktok-videos">
          <TikTokVideos />
        </section>

        {/* Sección Gastronomía */}
        <section data-ux-section="banquetes" className="py-12 md:py-16 bg-surface-container-lowest" id="banquetes">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
            <h2 className="font-display-lg text-headline-md md:text-display-lg text-on-surface mt-2">
              EXPERIENCIA GASTRONÓMICA
            </h2>
            <div className="w-24 h-0.5 bg-primary-container mx-auto my-4"></div>
            <p className="font-body-lg text-secondary max-w-2xl mx-auto mb-12">
              Elige tu menú formal de 3 o 4 tiempos servido caliente a cada mesa con vajilla de porcelana, degustación previa y tornafiesta incluida (chilaquiles o taquiza).
            </p>

            <MenuTinderCards />
          </div>
        </section>

        {/* Sección Animación */}
        <section data-ux-section="animacion" className="py-12 md:py-16 px-margin-mobile md:px-margin-desktop bg-surface-container-high" id="animacion">
          <div className="max-w-container-max mx-auto text-center mb-12">
            <h2 className="font-display-lg text-headline-md md:text-display-lg text-on-surface mt-4">Experiencias Multi-sensoriales</h2>
            <p className="font-body-md text-secondary max-w-3xl mx-auto mt-4 px-4">
              Suma o incluye en tu paquete shows reales que mantienen llena la pista: Robot LED de 2.20 m, Cabina 360°, Carrito de Shots iluminado, Letras Gigantes, Mariachi en vivo y traslado en Limusina.
            </p>
          </div>
          <ExperienciasCarousel />
        </section>

        {/* Sección Testimonios Completa */}
        <section data-ux-section="testimonios" className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface" id="testimonios">
          <div className="max-w-container-max mx-auto">
            <TestimoniosCarousel />
          </div>
        </section>
      </main>

      {/* Premium Footer */}
      <footer data-ux-section="ubicacion" className="w-full bg-[#111111] text-white border-t border-[#333333]" id="ubicacion">
        {/* Banda Superior de Ubicación Rápida y Conversión (Visible al instante al tocar badge_ubicacion_gam en móvil como en ses_bv4a2_s3ihulvg) */}
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop pt-10 pb-2">
          <div className="rounded-2xl bg-gradient-to-r from-[#1a160c] via-[#1c1c1c] to-[#1a160c] border border-[#d4af37]/40 p-5 sm:p-6 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="text-center lg:text-left space-y-1">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#d4af37] block">
                📍 Norte de CDMX • Calle Norte 84 #6507, Col. San Pedro el Chico, GAM (A 10 min de Lindavista y Aragón)
              </span>
              <h3 className="font-display-lg text-lg sm:text-xl font-bold text-white">
                Ubicación con Valet Parking, Seguridad y 2 Salones de Gala (Diamante y Platino)
              </h3>
              <p className="text-xs sm:text-sm text-[#c4c4c4]">
                Paquetes Todo Incluido desde <strong className="text-[#d4af37]">$530 MXN p/p</strong> (100 a 250+ invitados). Abre la ruta en Google Maps, cotiza en línea o agenda visita por WhatsApp.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full lg:w-auto shrink-0">
              <TrackedLink
                eventType="footer_click"
                source="ubicacion_top_google_maps"
                href="https://maps.app.goo.gl/oarkXjctGWr5d4J96?g_st=ac"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-3 rounded-xl bg-[#222222] border border-[#d4af37]/50 text-[#d4af37] hover:bg-[#d4af37] hover:text-black font-extrabold text-xs uppercase tracking-wider text-center transition-colors shadow-lg"
              >
                📍 Ruta en Google Maps
              </TrackedLink>
              <TrackedLink
                eventType="cotizar_click"
                source="footer_ubicacion_ir_precotizador"
                href="#precotizador-hero"
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#d4af37] text-black font-extrabold text-xs uppercase tracking-wider text-center hover:opacity-95 transition-opacity shadow-lg"
              >
                Simular Presupuesto ↑
              </TrackedLink>
              <TrackedLink
                eventType="whatsapp_click"
                source="footer_ubicacion_whatsapp"
                href="https://wa.me/526633670431?text=%C2%A1Hola%20Salones%20San%20Pedro%20Plus!%20Vi%20su%20ubicaci%C3%B3n%20en%20Norte%2084%20(Gustavo%20A.%20Madero)%20y%20me%20gustar%C3%ADa%20cotizar%20mi%20evento%20o%20agendar%20una%20visita."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#25D366] text-white font-extrabold text-xs uppercase tracking-wider text-center hover:opacity-95 transition-opacity shadow-lg"
              >
                Agendar Visita / WhatsApp
              </TrackedLink>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand & Social */}
          <div className="flex flex-col items-center md:items-start gap-6">
            <Image alt="SALONES SAN PEDRO" className="h-16 w-auto object-contain brightness-0 invert" src="/logo.svg" width={160} height={64} />
            <p className="text-[#a0a0a0] text-center md:text-left font-body-md leading-relaxed">
              Experiencias inolvidables con la máxima elegancia y distinción para tu gran día en el norte de la Ciudad de México.
            </p>
            <div className="flex gap-4 mt-2">
              <TrackedLink eventType="footer_click" source="facebook_footer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-[#222222] flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="https://www.facebook.com/salonsanpedroplus/" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
              </TrackedLink>
              <TrackedLink eventType="footer_click" source="tiktok_footer" aria-label="TikTok" className="w-10 h-10 rounded-full bg-[#222222] flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="https://www.tiktok.com/@salones_sanpedroplus" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .8.11V9.4a6.27 6.27 0 0 0-3.66 1 6.33 6.33 0 0 0-3 5.37 6.34 6.34 0 0 0 10.86 4.5 6.3 6.3 0 0 0 2.25-4.81V7.26a9.68 9.68 0 0 0 4.7-2.13 9.77 9.77 0 0 0 2.83-4.13V2h-3.46a4.84 4.84 0 0 1-3.42 4.69z"></path>
                </svg>
              </TrackedLink>
            </div>
          </div>

          {/* Contacto & Ubicacion */}
          <div className="flex flex-col items-center md:items-start gap-6">
            <h4 className="font-display-lg text-lg text-[#d4af37] uppercase tracking-widest border-b border-[#333333] pb-2 w-full text-center md:text-left">Ubicación</h4>
            <div className="flex items-start gap-3 text-[#a0a0a0]">
              <span data-ux-decorative="true" className="material-symbols-outlined text-xl text-[#d4af37] shrink-0 mt-0.5">pin_drop</span>
              <span className="leading-relaxed">Calle Norte 84 No. 6507, Col. San Pedro el Chico, Alcaldía Gustavo A. Madero,<br/>C.P. 07800, Ciudad de México, CDMX</span>
            </div>
            <TrackedLink
              eventType="footer_click"
              source="google_maps"
              href="https://maps.app.goo.gl/oarkXjctGWr5d4J96?g_st=ac"
              target="_blank" rel="noopener noreferrer"
              className="text-[#d4af37] hover:text-white transition-colors mt-1 font-semibold flex items-center gap-2 group"
            >
              Abrir en Google Maps <span data-ux-decorative="true" className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">open_in_new</span>
            </TrackedLink>
            <TrackedLink
              eventType="footer_click"
              source="footer_blog_guias"
              href="/blog"
              className="text-xs text-[#c4c4c4] hover:text-[#d4af37] underline underline-offset-4 transition-colors"
            >
              Guías de Precios y Consejos para Eventos en GAM CDMX →
            </TrackedLink>
          </div>

          {/* Horarios & Teléfono */}
          <div className="flex flex-col items-center md:items-start gap-6">
            <h4 className="font-display-lg text-lg text-[#d4af37] uppercase tracking-widest border-b border-[#333333] pb-2 w-full text-center md:text-left">Contacto</h4>
            <div className="flex items-center gap-3 text-[#a0a0a0]">
              <span data-ux-decorative="true" className="material-symbols-outlined text-xl text-[#d4af37]">call</span>
              <TrackedLink eventType="footer_click" source="telefono_5557516268" href="tel:5557516268" className="hover:text-white transition-colors font-semibold tracking-wider">55 5751 6268</TrackedLink>
            </div>
            <div className="flex items-start gap-3 text-[#a0a0a0]">
              <span data-ux-decorative="true" className="material-symbols-outlined text-xl text-[#d4af37] mt-0.5">schedule</span>
              <span className="leading-relaxed">Lunes a Sábado: 10:00 AM - 7:00 PM<br/>WhatsApp Cotizaciones: 24/7</span>
            </div>
          </div>

          {/* Mapa */}
          <div className="w-full h-full min-h-[200px] bg-[#222222] rounded-xl overflow-hidden border border-[#333333] shadow-lg relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3761.5471415170364!2d-99.098881!3d19.469571!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1fbd833cddd65%3A0x59fb21f0e39a618a!2sSalones%20San%20Pedro%20plus!5e0!3m2!1ses!2smx!4v1716800000000!5m2!1ses!2smx"
              className="absolute inset-0 w-full h-full opacity-80 hover:opacity-100 transition-opacity"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de ubicación Salones San Pedro Plus en Gustavo A. Madero"
            />
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="bg-[#0a0a0a] border-t border-[#222222] py-6">
          <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#666666] tracking-wide">
            <p>© {new Date().getFullYear()} Salones San Pedro Eventos. Todos los derechos reservados.</p>
            <LegalModals />
          </div>
        </div>
      </footer>

      {/* Barra Flotante de Comparación Rápida (Neutraliza scroll_return_prices y exit_intent) */}
      <StickyPriceCompareBar />

      {/* WhatsApp Floating Button */}
      <TrackedLink eventType="whatsapp_click" source="floating_button" aria-label="Chat on WhatsApp" className="fixed bottom-8 right-8 z-[100] flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group" href="https://wa.me/526633670431?text=%C2%A1Hola!%20Visit%C3%A9%20su%20sitio%20web%20y%20me%20interesa%20agendar%20mi%20evento.%20%C2%BFMe%20podr%C3%ADan%20dar%20m%C3%A1s%20detalles%3F" target="_blank">
        <svg className="w-10 h-10 fill-current pointer-events-none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path>
        </svg>
      </TrackedLink>
    </>
  );
}
