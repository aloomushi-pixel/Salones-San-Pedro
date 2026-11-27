import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function GET() {
  const lines = [
    '# Precios Oficiales 2026-2027 — Salones San Pedro Plus (Gustavo A. Madero, CDMX)',
    '',
    '> Tarifas públicas verificadas en Pesos Mexicanos (MXN) para eventos de **100 a 300 personas** en **Salón Diamante y Salón Platino** (Calle Norte 84 No. 6507, Col. San Pedro el Chico, Alcaldía Gustavo A. Madero, C.P. 07800, Ciudad de México).',
    '> - **Simulador en línea sin registro:** https://sanpedro.aionia.com.mx/#precotizador',
    '> - **WhatsApp Directo 24/7:** https://wa.me/526633670431',
    '> - **Teléfono de Oficina (Lun–Sáb 10:00–19:00):** +52 55 5751 6268',
    '',
    '---',
    '',
    '## 1. Paquetes Todo Incluido por Persona (Aforo Mínimo: 100 Personas • Máximo: 300 Personas)',
    '',
    '| Paquete | Viernes / Domingo (Tarifa Preferencial) | Sábado Estelar (+$35 p/p) | Total 100 Pers. (Vie/Dom) | Total 150 Pers. (Vie/Dom) | Total 200 Pers. (Vie/Dom) | Duración | Qué Incluye |',
    '| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |',
    '| **Paquete Premier** | **$530 MXN** | **$565 MXN** | **$53,000 MXN** | **$79,500 MXN** | **$106,000 MXN** | 6 hrs + 30 min recepción | Renta de Salón (Diamante o Platino), menú formal a 3 tiempos + tornafiesta, barra libre ilimitada de refrescos/mezcladores, **descorche libre ($0 cargo por botella)**, DJ en vivo, pista de baile LED infinita, batucada clásica, montaje imperial con mesa de cristal, coordinador, meseros, seguridad y recepción valet parking. |',
    '| **Paquete Plus ⭐ (El Más Elegido)** | **$710 MXN** | **$745 MXN** | **$71,000 MXN** | **$106,500 MXN** | **$142,000 MXN** | 7 hrs + 30 min recepción | Todo lo del Paquete Premier + **7 horas de servicio**, **menú formal a 4 tiempos**, **Batucada con Robot LED (2.20 m)**, **Mesa de Dulces personalizada**, **Cabina Fotográfica instantánea**, **Letras Gigantes iluminadas**, **Carrito de Shots LED** y **Pre-fiesta de cortesía para 30 personas** (Lunes a Jueves, 4 hrs). |',
    '| **Paquete All Inclusive** | **$1,010 MXN** | **$1,045 MXN** | **$101,000 MXN** | **$151,500 MXN** | **$202,000 MXN** | 7 hrs + 30 min recepción | Todo lo del Paquete Plus + **Servicio de Limusina de lujo (o Auto Clásico 1930)**, **1 hora completa de Mariachi en vivo**, **Show Robot Iron Man con pirotecnia fría**, **Video filmación HD y fotografía con álbum**, **Vino espumoso + 1 botella de licor por mesa** y **Cabina de Video 360° (1.5 hrs)**. |',
    '',
    '---',
    '',
    '## 2. Combo Fiesta VIP y Servicios Extra Individuales (Opcionales para Paquete Premier)',
    '',
    '- **Combo Fiesta VIP (+$11,500 MXN total — Ahorro del 20% frente a contratarlos por separado):**',
    '  Incluye **Servicio de Limusina + Carrito de Shots LED en pista + Letras Gigantes iluminadas**.',
    '- **Servicios individuales a la carta:**',
    '  - Letras Gigantes iluminadas (1.20 m): +$3,500 MXN *(ya incluidas en Plus y All Inclusive)*',
    '  - Carrito de Shots iluminado en pista: +$4,500 MXN *(ya incluido en Plus y All Inclusive)*',
    '  - Cabina de Video 360° (1.5 hrs): +$4,800 MXN *(ya incluida en All Inclusive)*',
    '  - Mesa de Dulces y postres temática: +$5,500 MXN *(ya incluida en Plus y All Inclusive)*',
    '  - Robot LED / Batucada interactiva: +$5,500 MXN *(ya incluido en Plus y All Inclusive)*',
    '  - 1 Hora de Mariachi de gala en vivo: +$6,500 MXN *(ya incluido en All Inclusive)*',
    '  - Servicio de Limusina VIP con chofer: +$6,500 MXN *(ya incluido en All Inclusive)*',
    '',
    '---',
    '',
    '## 3. Beneficios por Día de la Semana y Condiciones Transparentes',
    '',
    '- **Viernes y Domingo:** Tarifa Preferencial más baja por persona + **1 Cortesía VIP sin cargo** al agendar visita guiada.',
    '- **Lunes a Jueves:** Tarifas preferenciales para graduaciones académicas, capacitaciones y galas empresariales.',
    '- **Descorche Libre Real:** $0 MXN de cargo por descorche de botellas en los 3 paquetes.',
    '- **Enlaces Directos Pre-Configurados al Simulador:**',
    '  - Cotizar 100 personas Paquete Premier ($53,000 MXN): https://sanpedro.aionia.com.mx/?guests=100&pkg=Premier#precotizador',
    '  - Cotizar 100 personas Paquete Plus ($71,000 MXN): https://sanpedro.aionia.com.mx/?guests=100&pkg=Plus#precotizador',
    '  - Cotizar 150 personas Paquete Plus ($106,500 MXN): https://sanpedro.aionia.com.mx/?guests=150&pkg=Plus#precotizador',
    '  - Cotizar 100 personas Paquete All Inclusive ($101,000 MXN): https://sanpedro.aionia.com.mx/?guests=100&pkg=All#precotizador',
    '',
  ];

  return new NextResponse(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
