'use client';

import React, { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/utils/trackEvent';

const PACKAGES = [
  {
    id: 'Premier',
    name: 'Premier',
    price: 530,
    minGuests: 100,
    badge: 'Desde 100 pers.',
    features: ['6 hrs servicio', 'Menú 3 tiempos', 'Barra mezcladores', 'DJ y luces'],
  },
  {
    id: 'Plus',
    name: 'Plus',
    price: 710,
    minGuests: 100,
    badge: '⭐ El Más Elegido',
    features: ['7 hrs servicio', 'Menú 4 tiempos', 'Robot LED + Batucada', 'Mesa dulces y Cabina'],
  },
  {
    id: 'All Inclusive',
    name: 'All Inclusive',
    price: 1010,
    minGuests: 100,
    badge: 'Todo Incluido',
    features: ['Mariachi (1 hr)', 'Limusina', 'Cabina 360 + Video', 'Botella por mesa'],
  },
];

// Rangos comenzando en 100 personas como base del cotizador
const GUEST_RANGE_CARDS = [
  { label: '100', sub: 'Desde 100 pers.', value: 100 },
  { label: '120 – 140', sub: 'Estándar Plus', value: 120 },
  { label: '150 – 180', sub: 'Clásico Gala', value: 150 },
  { label: '200 – 300', sub: 'Gran Evento', value: 200 },
];

const QUICK_GUEST_PRESETS = [100, 120, 150, 180, 200, 230, 250, 300];

const PREFERRED_DAYS = [
  {
    id: 'Sábado',
    label: 'Sábado',
    badge: 'Alta Demanda',
    benefit: 'Sujeto a disponibilidad de fecha',
    hasBonus: false,
    icon: 'calendar_month',
  },
  {
    id: 'Viernes',
    label: 'Viernes',
    badge: '🎁 Tarifa Preferencial',
    benefit: '+ Cortesía VIP de Bienvenida',
    hasBonus: true,
    icon: 'sell',
  },
  {
    id: 'Domingo',
    label: 'Domingo',
    badge: '🎁 Bono Familiar',
    benefit: '+ Hora o Cortesía Especial',
    hasBonus: true,
    icon: 'wb_sunny',
  },
  {
    id: 'Entre Semana',
    label: 'Lunes a Jueves',
    badge: '🎁 Tarifa Especial',
    benefit: 'Ideal Corporativo / Social',
    hasBonus: true,
    icon: 'event_available',
  },
];

const SEASONS = [
  { id: 'Próximos 1-3 meses', label: 'Próximos 1–3 meses' },
  { id: 'Primavera / Graduaciones (Abr-Jun)', label: 'Abr – Jun (Primavera)' },
  { id: 'Verano (Jul-Sep)', label: 'Jul – Sep (Verano)' },
  { id: 'Temporada Alta / Fin de Año (Oct-Dic)', label: 'Oct – Dic (Fin de Año)' },
  { id: 'Invierno (Ene-Mar)', label: 'Ene – Mar (Invierno)' },
  { id: '2027 / Planeación Anticipada', label: 'Año 2027 / Anticipado' },
];

const EVENT_KINDS = [
  { id: 'XV Años', label: 'XV Años', icon: 'auto_awesome' },
  { id: 'Boda', label: 'Boda', icon: 'favorite' },
  { id: 'Graduación', label: 'Graduación', icon: 'school' },
  { id: 'Bautizo / Cumpleaños', label: 'Bautizo / Cumple', icon: 'cake' },
  { id: 'Empresarial', label: 'Empresarial', icon: 'business_center' },
];

const EXTRAS = [
  { id: 'limusina', label: 'Servicio de Limusina', icon: 'directions_car', approxPrice: 6500 },
  { id: 'shots', label: 'Carrito de Shots', icon: 'local_bar', approxPrice: 4500 },
  { id: 'letras', label: 'Letras Gigantes', icon: 'format_size', approxPrice: 3500 },
  { id: 'dulces', label: 'Mesa de Dulces', icon: 'icecream', approxPrice: 5500 },
  { id: 'mariachi', label: 'Mariachi', icon: 'music_note', approxPrice: 6500 },
  { id: 'robot', label: 'Robot LED / Batucada', icon: 'smart_toy', approxPrice: 5500 },
  { id: 'cabina', label: 'Cabina 360', icon: 'camera', approxPrice: 4800 },
];

const COMBO_VIP_IDS = ['limusina', 'shots', 'letras'];
const COMBO_VIP_PRICE = 11500; // Ahorro conjunto frente a $14,500 individual

// Servicios que ya vienen incluidos sin costo extra en cada nivel de paquete
const PACKAGE_INCLUDED_EXTRAS: Record<string, string[]> = {
  Premier: [],
  Plus: ['dulces', 'robot', 'cabina'],
  'All Inclusive': ['limusina', 'dulces', 'mariachi', 'robot', 'cabina'],
};

const STEP_LABELS = [
  { num: 1, label: 'Aforo' },
  { num: 2, label: 'Fecha' },
  { num: 3, label: 'Paquete' },
  { num: 4, label: 'Simulador' },
];

export default function Precotizador() {
  const [step, setStep] = useState(1);

  // Iniciamos en 100 invitados como base mínima del cotizador
  const [guests, setGuests] = useState(100);
  const [hasTouchedGuests, setHasTouchedGuests] = useState(false);
  const [eventKind, setEventKind] = useState('Boda');
  const [preferredDay, setPreferredDay] = useState('Sábado');
  const [preferredSeason, setPreferredSeason] = useState('Temporada Alta / Fin de Año (Oct-Dic)');
  const [packageType, setPackageType] = useState('Plus');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [comboVipActive, setComboVipActive] = useState(false);
  const [lockedAttemptPkg, setLockedAttemptPkg] = useState<string | null>(null);
  const [showMathBreakdown, setShowMathBreakdown] = useState(true);
  const [wantsTour, setWantsTour] = useState(true);
  const [copiedQuote, setCopiedQuote] = useState(false);
  const [copiedLocation, setCopiedLocation] = useState(false);
  const [hydratedDraft, setHydratedDraft] = useState(false);

  const stepStartRef = useRef<number>(Date.now());
  const wizardStartRef = useRef<number>(Date.now());

  const scrollPrecotizadorIntoView = () => {
    if (typeof window === 'undefined') return;
    window.requestAnimationFrame(() => {
      const el = document.getElementById('precotizador');
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < 0 || rect.top > 140) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  };

  // Hidratación de borrador en sessionStorage (evita pérdida de avance en Paso 2/3/4 cuando Android/iOS recarga la pestaña al cambiar de app) + soporte de ?guests= desde el Blog SEO
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const params = new URLSearchParams(window.location.search);
      const queryGuests = Number(params.get('guests'));
      const queryPkg = params.get('pkg');
      if (queryGuests && queryGuests >= 50 && queryGuests <= 300) {
        const clampedGuests = Math.max(100, queryGuests);
        setGuests(clampedGuests);
        setHasTouchedGuests(true);
        if (queryPkg === 'Plus') {
          setPackageType('Plus');
        } else if (queryPkg === 'All' || queryPkg === 'All Inclusive') {
          setPackageType('All Inclusive');
        } else if (queryPkg === 'Premier') {
          setPackageType('Premier');
        }
        setHydratedDraft(true);
        return;
      }

      const raw = window.sessionStorage.getItem('sanpedro_precotizador_draft_v1');
      if (raw) {
        const saved = JSON.parse(raw);
        if (typeof saved.guests === 'number' && saved.guests >= 50 && saved.guests <= 300) {
          setGuests(Math.max(100, saved.guests));
        }
        if (typeof saved.hasTouchedGuests === 'boolean') {
          setHasTouchedGuests(saved.hasTouchedGuests);
        }
        if (typeof saved.eventKind === 'string') {
          setEventKind(saved.eventKind);
        }
        if (typeof saved.preferredDay === 'string') {
          setPreferredDay(saved.preferredDay);
        }
        if (typeof saved.preferredSeason === 'string') {
          setPreferredSeason(saved.preferredSeason);
        }
        if (typeof saved.packageType === 'string') {
          setPackageType(saved.packageType);
        }
        if (Array.isArray(saved.selectedExtras)) {
          setSelectedExtras(saved.selectedExtras);
        }
        if (typeof saved.comboVipActive === 'boolean') {
          setComboVipActive(saved.comboVipActive);
        }
        if (typeof saved.wantsTour === 'boolean') {
          setWantsTour(saved.wantsTour);
        }
        if (typeof saved.step === 'number' && saved.step >= 1 && saved.step <= 4) {
          setStep(saved.step);
        }
      }
    } catch {
      // Ignorar errores de sessionStorage en modo incógnito restringido
    }
    setHydratedDraft(true);
  }, []);

  // Guardar avance automáticamente en sessionStorage
  useEffect(() => {
    if (!hydratedDraft || typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(
        'sanpedro_precotizador_draft_v1',
        JSON.stringify({
          step,
          guests,
          hasTouchedGuests,
          eventKind,
          preferredDay,
          preferredSeason,
          packageType,
          selectedExtras,
          comboVipActive,
          wantsTour,
          updatedAt: Date.now(),
        })
      );
      window.dispatchEvent(
        new CustomEvent('ssp:sync-from-precotizador', {
          detail: {
            guests,
            eventKind,
            preferredDay,
            packageType,
          },
        })
      );
    } catch {
      // Ignorar si sessionStorage no está disponible
    }
  }, [
    hydratedDraft,
    step,
    guests,
    hasTouchedGuests,
    eventKind,
    preferredDay,
    preferredSeason,
    packageType,
    selectedExtras,
    comboVipActive,
    wantsTour,
  ]);

  const handleResetQuote = () => {
    setStep(1);
    setGuests(100);
    setHasTouchedGuests(false);
    setEventKind('Boda');
    setPreferredDay('Sábado');
    setPreferredSeason('Temporada Alta / Fin de Año (Oct-Dic)');
    setPackageType('Premier');
    setSelectedExtras([]);
    setComboVipActive(false);
    setLockedAttemptPkg(null);
    try {
      window.sessionStorage.removeItem('sanpedro_precotizador_draft_v1');
    } catch {
      // Ignorar
    }
  };

  useEffect(() => {
    stepStartRef.current = Date.now();
  }, [step]);

  useEffect(() => {
    const handlePreselectPackage = (e: Event) => {
      const customEvent = e as CustomEvent<{
        packageId?: string;
        guests?: number;
        dayMode?: 'viernes_domingo' | 'sabado';
        extraId?: string;
      }>;
      const pkg = customEvent.detail?.packageId || 'Plus';
      const rawGuests = customEvent.detail?.guests || 100;
      const effectiveGuests = Math.max(100, rawGuests);
      const requestedExtra = customEvent.detail?.extraId;

      setGuests(effectiveGuests);
      setHasTouchedGuests(true);
      setPackageType(pkg);
      if (customEvent.detail?.dayMode === 'viernes_domingo') {
        setPreferredDay('Viernes');
      } else if (customEvent.detail?.dayMode === 'sabado') {
        setPreferredDay('Sábado');
      }
      if (requestedExtra) {
        const pkgIncluded = PACKAGE_INCLUDED_EXTRAS[pkg] || [];
        if (!pkgIncluded.includes(requestedExtra)) {
          setSelectedExtras((prev) =>
            prev.includes(requestedExtra) ? prev : [...prev, requestedExtra]
          );
        }
      }
      setLockedAttemptPkg(null);
      setStep(3);
    };

    const handleSyncFromPaquetes = (e: Event) => {
      const customEvent = e as CustomEvent<{
        packageId?: string;
        guests?: number;
        dayMode?: 'viernes_domingo' | 'sabado';
      }>;
      const rawGuests = customEvent.detail?.guests;
      const pkg = customEvent.detail?.packageId;
      if (typeof rawGuests === 'number' && rawGuests >= 50 && rawGuests <= 300) {
        const clampedGuests = Math.max(100, rawGuests);
        setGuests(clampedGuests);
        setHasTouchedGuests(true);
        if (pkg) {
          setPackageType(pkg);
        }
      } else if (pkg) {
        setPackageType(pkg);
      }
      if (customEvent.detail?.dayMode === 'viernes_domingo') {
        setPreferredDay('Viernes');
      } else if (customEvent.detail?.dayMode === 'sabado') {
        setPreferredDay('Sábado');
      }
      setLockedAttemptPkg(null);
    };

    window.addEventListener('ssp:select-package', handlePreselectPackage);
    window.addEventListener('ssp:sync-from-paquetes', handleSyncFromPaquetes);
    return () => {
      window.removeEventListener('ssp:select-package', handlePreselectPackage);
      window.removeEventListener('ssp:sync-from-paquetes', handleSyncFromPaquetes);
    };
  }, []);

  const getGuestsBucket = (val: number) => {
    if (val < 150) return '100 a 149 personas';
    if (val < 200) return '150 a 199 personas';
    return '200+ personas';
  };

  const applyGuestsValue = (newVal: number, recordTelemetry = false) => {
    const clamped = Math.min(300, Math.max(100, newVal));
    setGuests(clamped);
    setHasTouchedGuests(true);
    setLockedAttemptPkg(null);
    if (recordTelemetry) {
      trackEvent('guests_slider_adjust', `aforo_${clamped}`, {
        section: 'precotizador',
        guests_range: getGuestsBucket(clamped),
        extra: { exact_guests: clamped, manually_adjusted: true },
      });
    }
  };

  // Actualización funcional sin latencia para evitar rage_click en botones -10 / +10
  const handleGuestsDelta = (delta: number) => {
    setGuests((prev) => {
      const clamped = Math.min(300, Math.max(100, prev + delta));
      setHasTouchedGuests(true);
      setLockedAttemptPkg(null);
      trackEvent('guests_slider_adjust', `aforo_${clamped}`, {
        section: 'precotizador',
        guests_range: getGuestsBucket(clamped),
        extra: { exact_guests: clamped, manually_adjusted: true },
      });
      return clamped;
    });
  };

  const handleStep1Next = () => {
    const duration = Date.now() - stepStartRef.current;
    if (guests < 100 && packageType !== 'Premier') {
      setPackageType('Premier');
    } else if (
      guests >= 100 &&
      packageType === 'Premier' &&
      (eventKind === 'XV Años' || eventKind === 'Boda' || eventKind === 'Graduación')
    ) {
      setPackageType('Plus');
    }
    trackEvent('precotizador_step', 'step_1_completado', {
      section: 'precotizador',
      step_number: 1,
      guests_range: getGuestsBucket(guests),
      event_kind: eventKind,
      timers: { step_duration_ms: duration },
      extra: { exact_guests: guests, manually_adjusted: hasTouchedGuests },
    });
    setStep(2);
    scrollPrecotizadorIntoView();
  };

  const handleStep2Next = () => {
    const duration = Date.now() - stepStartRef.current;
    trackEvent('precotizador_step', 'step_2_completado', {
      section: 'precotizador',
      step_number: 2,
      guests_range: getGuestsBucket(guests),
      event_kind: eventKind,
      preferred_day: preferredDay,
      preferred_season: preferredSeason,
      timers: { step_duration_ms: duration },
      extra: { exact_guests: guests },
    });
    setStep(3);
    scrollPrecotizadorIntoView();
  };

  const handleStep3Next = () => {
    const duration = Date.now() - stepStartRef.current;
    const includedIds = PACKAGE_INCLUDED_EXTRAS[packageType] || [];
    const normalizedExtras = selectedExtras
      .filter((id) => !includedIds.includes(id))
      .map((id) => EXTRAS.find((e) => e.id === id)?.label || id);
    if (comboVipActive && packageType !== 'All Inclusive') {
      normalizedExtras.unshift('Combo Fiesta VIP (Limusina + Shots + Letras)');
    }
    const pkgObj = PACKAGES.find((p) => p.id === packageType);
    const pkgPrice = pkgObj ? pkgObj.price : 530;
    const calcBase = guests * pkgPrice;
    const calcExtras =
      (comboVipActive && packageType !== 'All Inclusive' ? COMBO_VIP_PRICE : 0) +
      selectedExtras.reduce((sum, id) => {
        if (includedIds.includes(id)) return sum;
        const ex = EXTRAS.find((e) => e.id === id);
        return sum + (ex ? ex.approxPrice : 0);
      }, 0);
    const calcTotal = calcBase + calcExtras;
    const calcPerPerson = Math.round(calcTotal / guests);

    trackEvent('precotizador_step', 'step_3_completado', {
      section: 'precotizador',
      step_number: 3,
      guests_range: getGuestsBucket(guests),
      package_name: `Paquete ${packageType}`,
      event_kind: eventKind,
      preferred_day: preferredDay,
      preferred_season: preferredSeason,
      timers: { step_duration_ms: duration },
      extra: {
        exact_guests: guests,
        extras: normalizedExtras,
        combo_vip: comboVipActive,
        estimated_budget: calcTotal,
        effective_per_person: calcPerPerson,
      },
    });
    setStep(4);
    scrollPrecotizadorIntoView();
  };

  const handleBackStep = (targetStep: number) => {
    if (targetStep === step) return;
    const duration = Date.now() - stepStartRef.current;
    trackEvent('precotizador_backtrack', `back_from_${step}_to_${targetStep}`, {
      section: 'precotizador',
      step_number: step,
      guests_range: getGuestsBucket(guests),
      package_name: `Paquete ${packageType}`,
      preferred_day: preferredDay,
      timers: { step_duration_ms: duration },
    });
    setStep(targetStep);
    scrollPrecotizadorIntoView();
  };

  const handleLockedPackageClick = (pkgName: string) => {
    setLockedAttemptPkg(pkgName);
    trackEvent('locked_package_click', `locked_${pkgName.toLowerCase().replace(/\s+/g, '_')}`, {
      section: 'precotizador',
      guests_range: getGuestsBucket(guests),
      locked_package_attempted: pkgName,
      preferred_day: preferredDay,
      preferred_season: preferredSeason,
      extra: { exact_guests: guests },
    });
  };

  const handleUpsellTo100 = (targetPkgName = 'Plus') => {
    setGuests(100);
    setHasTouchedGuests(true);
    setPackageType(targetPkgName);
    setLockedAttemptPkg(null);
    trackEvent('precotizador_step', 'upsell_a_100_invitados', {
      section: 'precotizador',
      guests_range: '100 a 149 personas',
      package_name: `Paquete ${targetPkgName}`,
      preferred_day: preferredDay,
      preferred_season: preferredSeason,
      extra: { exact_guests: 100, upsell_triggered: true },
    });
  };

  const handleToggleComboVip = () => {
    const nextState = !comboVipActive;
    setComboVipActive(nextState);
    if (nextState) {
      // Asegurar que los 3 servicios del combo queden incluidos sin duplicarse como individuales
      setSelectedExtras((prev) => prev.filter((id) => !COMBO_VIP_IDS.includes(id)));
      trackEvent('extra_service_interest', 'combo_fiesta_vip', {
        section: 'precotizador',
        element_text: 'Combo Fiesta VIP (Limusina + Shots + Letras)',
        guests_range: getGuestsBucket(guests),
        package_name: `Paquete ${packageType}`,
      });
    }
  };

  const includedByPackageIds = PACKAGE_INCLUDED_EXTRAS[packageType] || [];

  const handleExtraToggle = (id: string) => {
    if (includedByPackageIds.includes(id)) {
      return;
    }
    if (comboVipActive && COMBO_VIP_IDS.includes(id)) {
      // Si desmarca uno de los del combo, desactivar combo y dejar los otros dos
      setComboVipActive(false);
      setSelectedExtras((prev) => [
        ...prev,
        ...COMBO_VIP_IDS.filter((cid) => cid !== id),
      ]);
      return;
    }

    const extraObj = EXTRAS.find((e) => e.id === id);
    const willSelect = !selectedExtras.includes(id);
    if (willSelect && extraObj) {
      trackEvent('extra_service_interest', `extra_${id}`, {
        section: 'precotizador',
        element_text: extraObj.label,
        guests_range: getGuestsBucket(guests),
        package_name: `Paquete ${packageType}`,
      });
    }

    const nextExtras = selectedExtras.includes(id)
      ? selectedExtras.filter((e) => e !== id)
      : [...selectedExtras, id];

    // Si el usuario seleccionó manualmente los 3 extras de COMBO_VIP_IDS (limusina, shots, letras),
    // activar automáticamente Combo Fiesta VIP ($11,500 en lugar de $14,500) ahorrándole $3,000 MXN
    if (
      packageType !== 'All Inclusive' &&
      !comboVipActive &&
      COMBO_VIP_IDS.every((cid) => nextExtras.includes(cid))
    ) {
      setComboVipActive(true);
      setSelectedExtras(nextExtras.filter((e) => !COMBO_VIP_IDS.includes(e)));
      trackEvent('extra_service_interest', 'combo_fiesta_vip_auto_bundle', {
        section: 'precotizador',
        element_text: 'Combo Fiesta VIP Auto-Activado (Ahorro $3,000)',
        guests_range: getGuestsBucket(guests),
        package_name: `Paquete ${packageType}`,
      });
      return;
    }

    setSelectedExtras(nextExtras);
  };

  const getPackagePrice = () => {
    const pkg = PACKAGES.find((p) => p.id === packageType);
    return pkg ? pkg.price : 530;
  };

  const basePackageBudget = guests * getPackagePrice();
  const extrasTotal =
    (comboVipActive && packageType !== 'All Inclusive' ? COMBO_VIP_PRICE : 0) +
    selectedExtras.reduce((sum, id) => {
      if (includedByPackageIds.includes(id)) return sum;
      const ex = EXTRAS.find((e) => e.id === id);
      return sum + (ex ? ex.approxPrice : 0);
    }, 0);
  const budget = basePackageBudget + extrasTotal;
  const effectivePerPerson = Math.round(budget / guests);

  const selectedDayInfo =
    PREFERRED_DAYS.find((d) => d.id === preferredDay) || PREFERRED_DAYS[0];

  const activeExtraLabels = [
    ...(comboVipActive && packageType !== 'All Inclusive'
      ? ['Combo Fiesta VIP (Limusina + Carrito de Shots + Letras Gigantes)']
      : []),
    ...EXTRAS.filter(
      (e) => selectedExtras.includes(e.id) && !includedByPackageIds.includes(e.id)
    ).map((e) => e.label),
  ];
  const extrasText =
    activeExtraLabels.length > 0 ? activeExtraLabels.join(', ') : 'Ninguno adicional';

  const bonusText = selectedDayInfo.hasBonus
    ? `\n• Beneficio aplicable: ${selectedDayInfo.badge} (${selectedDayInfo.benefit})`
    : '';
  const tourText = wantsTour
    ? `\n• Solicitud: Me gustaría agendar un recorrido presencial para conocer los Salones Diamante y Platino.`
    : '';

  const quoteSummaryMessage = `¡Hola! Realicé mi cotización en el Precotizador de Salones San Pedro Plus:\n• Tipo de evento: ${eventKind}\n• Invitados: ${guests} personas\n• Día de interés: ${preferredDay}\n• Temporada tentativa: ${preferredSeason}\n• Paquete elegido: Paquete ${packageType} ($${getPackagePrice()} p/p)\n• Extras / Combos: ${extrasText}${bonusText}\n• Presupuesto estimado: $${budget.toLocaleString('es-MX')} MXN ($${effectivePerPerson} p/p)${tourText}\n¿Podrían confirmarme disponibilidad de fecha y enviarme la cotización formal?`;

  const whatsappUrl = `https://wa.me/526633670431?text=${encodeURIComponent(quoteSummaryMessage)}`;

  const handleWhatsApp = () => {
    const totalWizardMs = Date.now() - wizardStartRef.current;

    trackEvent('whatsapp_click', 'precotizador', {
      section: 'precotizador',
      step_number: 4,
      guests_range: getGuestsBucket(guests),
      package_name: `Paquete ${packageType}`,
      event_kind: eventKind,
      preferred_day: preferredDay,
      preferred_season: preferredSeason,
      timers: {
        step_duration_ms: totalWizardMs,
      },
      extra: {
        exact_guests: guests,
        estimated_budget: budget,
        extras: activeExtraLabels,
        combo_vip: comboVipActive,
        wants_tour: wantsTour,
      },
    });
  };

  const handleCopyQuote = async () => {
    const shareUrl = `https://sanpedro.aionia.com.mx/?guests=${guests}&pkg=${encodeURIComponent(packageType)}&utm_source=quote_share#precotizador`;
    const copyText = `✨ Cotización Salones San Pedro Plus (${eventKind} • ${guests} personas)\n• Paquete ${packageType} ($${getPackagePrice()} p/p)\n• Día: ${preferredDay} (${preferredSeason})\n• Extras: ${extrasText}\n• Total Estimado: $${budget.toLocaleString('es-MX')} MXN ($${effectivePerPerson} p/p)\n🔗 Ver/ajustar esta cotización en línea: ${shareUrl}\n📍 Ubicación Google Maps (Norte 84 #6507, GAM CDMX): https://maps.app.goo.gl/oarkXjctGWr5d4J96?g_st=ac\n💬 WhatsApp Directo: https://wa.me/526633670431`;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopiedQuote(true);
      setTimeout(() => setCopiedQuote(false), 3500);
    } catch {
      // Fallback silencioso
    }
    trackEvent('text_copy', 'precotizador_copy_quote', {
      section: 'precotizador',
      step_number: 4,
      guests_range: getGuestsBucket(guests),
      package_name: `Paquete ${packageType}`,
      event_kind: eventKind,
      preferred_day: preferredDay,
      preferred_season: preferredSeason,
      copied_text: `$${budget.toLocaleString('es-MX')} MXN (${guests} pax - Paquete ${packageType})`,
      extra: {
        exact_guests: guests,
        estimated_budget: budget,
        effective_per_person: effectivePerPerson,
        extras: activeExtraLabels,
        combo_vip: comboVipActive,
      },
    });
  };

  const handleCopyLocation = async () => {
    const locationText = `Salones San Pedro Plus (Salón Diamante y Salón Platino)\n📍 Dirección: Calle Norte 84 No. 6507, Col. San Pedro el Chico, Alcaldía Gustavo A. Madero, CP 07800, CDMX\n🗺️ Google Maps: https://maps.app.goo.gl/oarkXjctGWr5d4J96?g_st=ac\n📱 WhatsApp Directo: 66 3367 0431`;
    try {
      await navigator.clipboard.writeText(locationText);
      setCopiedLocation(true);
      setTimeout(() => setCopiedLocation(false), 3500);
    } catch {
      // Fallback silencioso
    }
    trackEvent('text_copy', 'precotizador_copy_location', {
      section: 'precotizador',
      step_number: step,
      guests_range: getGuestsBucket(guests),
      copied_text: 'Salones San Pedro Plus - Calle Norte 84 #6507, GAM CDMX',
      extra: {
        exact_guests: guests,
        estimated_budget: budget,
      },
    });
  };

  return (
    <div
      id="precotizador"
      data-ux-section="precotizador"
      className="w-full max-w-xl mx-auto bg-surface-container border border-outline-variant/40 rounded-3xl p-4 sm:p-6 md:p-7 shadow-2xl relative overflow-hidden"
    >
      {/* Resplandor decorativo */}
      <div className="absolute -top-28 -right-28 w-56 h-56 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Encabezado Compacto + Stepper Táctil Interactivo */}
      <div className="relative z-10 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary block">
              Simulador de Precios en Tiempo Real
            </span>
            <h2 className="font-display-lg text-lg sm:text-2xl font-bold text-on-surface leading-tight">
              Precotizador de Evento
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            {step > 1 && (
              <button
                type="button"
                onClick={handleResetQuote}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-surface-container-low text-secondary hover:text-primary border border-outline-variant/30 transition-colors cursor-pointer"
                title="Reiniciar cotización desde el Paso 1"
              >
                Reiniciar
              </button>
            )}
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-surface-container-high text-secondary border border-outline-variant/30">
              Paso {step} de 4
            </span>
          </div>
        </div>

        {/* Barra de pasos con etiquetas táctiles (Navegación libre 1-4 para eliminar rage_click en "4 Simulador" detectado en ses_7f5ms_qz9ztoc2) */}
        <div className="grid grid-cols-4 gap-1.5">
          {STEP_LABELS.map((item) => {
            const isCompleted = item.num < step;
            const isCurrent = item.num === step;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => {
                  if (item.num < step) {
                    handleBackStep(item.num);
                  } else if (item.num > step) {
                    trackEvent('precotizador_step', `stepper_jump_to_${item.num}`, {
                      section: 'precotizador',
                      step_number: item.num,
                      guests_range: getGuestsBucket(guests),
                      package_name: `Paquete ${packageType}`,
                    });
                    setStep(item.num);
                    scrollPrecotizadorIntoView();
                  }
                }}
                className={`flex flex-col items-center py-1.5 px-1 rounded-xl border transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-primary bg-primary/15 text-primary font-bold shadow-xs'
                    : isCompleted
                    ? 'border-primary/40 bg-primary/5 text-on-surface hover:bg-primary/10'
                    : 'border-outline-variant/30 bg-surface-container-low/60 text-secondary hover:border-primary/40 hover:text-on-surface'
                }`}
              >
                <div className="flex items-center gap-1 text-[11px] pointer-events-none">
                  <span
                    data-ux-decorative="true"
                    className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                      isCurrent
                        ? 'bg-primary text-on-primary'
                        : isCompleted
                        ? 'bg-primary/80 text-on-primary'
                        : 'bg-outline-variant/30 text-secondary'
                    }`}
                  >
                    {isCompleted ? '✓' : item.num}
                  </span>
                  <span className="truncate">{item.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cuerpo del Paso Actual */}
      <div className="relative z-10 flex flex-col justify-between">
        {/* =================================================================
            PASO 1: RANGOS DESANCLADOS DE AFORO + GIRO DEL EVENTO
        ================================================================= */}
        {step === 1 && (
          <div className="animate-fade-in space-y-3.5">
            {/* Control de Invitados Desanclado */}
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-4 text-center">
              <label className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                1. Selecciona tu rango o número de invitados
              </label>

              {/* Botones de Rangos Claros (Base desde 100 personas) */}
              <div className="grid grid-cols-4 gap-1.5 mb-3">
                {GUEST_RANGE_CARDS.map((rc) => {
                  const isRangeSelected =
                    (rc.value === 100 && guests >= 100 && guests < 120) ||
                    (rc.value === 120 && guests >= 120 && guests <= 140) ||
                    (rc.value === 150 && guests >= 150 && guests < 200) ||
                    (rc.value === 200 && guests >= 200);
                  return (
                    <button
                      key={rc.label}
                      type="button"
                      onClick={() => applyGuestsValue(rc.value, true)}
                      className={`py-2 px-1.5 rounded-xl border text-center transition-all cursor-pointer ${
                        isRangeSelected
                          ? 'border-primary bg-primary/15 text-primary font-bold shadow-xs'
                          : 'border-outline-variant/30 bg-surface-container-low text-on-surface hover:border-primary/40'
                      }`}
                    >
                      <div className="text-xs font-extrabold pointer-events-none">{rc.label}</div>
                      <div className="text-[10px] text-secondary truncate pointer-events-none">
                        {rc.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Botones grandes [-10] Número [+10] sin latencia */}
              <div className="flex items-center justify-between max-w-xs mx-auto gap-3 my-2">
                <button
                  type="button"
                  data-ux-stepper="true"
                  onClick={() => handleGuestsDelta(-10)}
                  disabled={guests <= 100}
                  aria-label="Restar 10 invitados"
                  className="w-12 h-12 rounded-2xl bg-surface-container-high hover:bg-primary hover:text-on-primary active:scale-90 disabled:opacity-30 font-bold text-lg flex items-center justify-center transition-transform border border-outline-variant/40 cursor-pointer shrink-0 select-none"
                >
                  <span className="pointer-events-none">−10</span>
                </button>

                <div className="flex flex-col items-center">
                  <input
                    type="number"
                    min={100}
                    max={300}
                    step={10}
                    data-interactive="true"
                    aria-label="Número exacto de invitados (100 a 300)"
                    value={guests}
                    onChange={(e) => {
                      const rawVal = Number(e.target.value);
                      if (!Number.isNaN(rawVal)) {
                        const clamped = Math.max(100, Math.min(300, rawVal));
                        applyGuestsValue(clamped, true);
                      }
                    }}
                    onClick={() => handleGuestsDelta(10 <= 300 - guests ? 10 : -10)}
                    title="Toca para ajustar o escribe tu número de invitados (100 a 300)"
                    className="w-28 text-center text-4xl sm:text-5xl font-bold text-primary font-display-lg leading-none bg-transparent border-b border-dashed border-primary/40 focus:border-primary focus:outline-none cursor-pointer"
                  />
                  <span className="text-xs text-secondary font-medium mt-1 pointer-events-none">
                    {guests === 100
                      ? 'invitados (mínimo de paquete)'
                      : guests === 300
                      ? 'invitados (capacidad máxima 300)'
                      : 'invitados (toca para ajustar)'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const nextPkg = packageType === 'Premier' ? 'Plus' : 'Premier';
                      setPackageType(nextPkg);
                      trackEvent(
                        'precotizador_step',
                        `step1_badge_toggle_${nextPkg.toLowerCase()}`,
                        {
                          section: 'precotizador',
                          step_number: 1,
                          guests_range: getGuestsBucket(guests),
                          package_name: `Paquete ${nextPkg}`,
                          extra: {
                            exact_guests: guests,
                            estimated_budget: guests * (nextPkg === 'Premier' ? 530 : 710),
                          },
                        }
                      );
                    }}
                    className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/15 hover:bg-primary/25 border border-primary/30 text-[11px] font-bold text-primary transition-colors cursor-pointer"
                  >
                    <span className="pointer-events-none">
                      {`Premier $${(guests * 530).toLocaleString('es-MX')} • Plus ⭐ $${(guests * 710).toLocaleString('es-MX')}`}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  data-ux-stepper="true"
                  onClick={() => handleGuestsDelta(10)}
                  disabled={guests >= 300}
                  aria-label="Sumar 10 invitados"
                  className="w-12 h-12 rounded-2xl bg-surface-container-high hover:bg-primary hover:text-on-primary active:scale-90 disabled:opacity-30 font-bold text-lg flex items-center justify-center transition-transform border border-outline-variant/40 cursor-pointer shrink-0 select-none"
                >
                  <span className="pointer-events-none">+10</span>
                </button>
              </div>

              {/* Chips de selección rápida */}
              <div className="flex flex-wrap justify-center gap-1 my-2.5">
                {QUICK_GUEST_PRESETS.map((preset) => {
                  const isActive = guests === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => applyGuestsValue(preset, true)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-primary text-on-primary border-primary shadow-xs scale-105'
                          : 'bg-surface-container-high/70 text-on-surface border-outline-variant/30 hover:border-primary/50'
                      }`}
                    >
                      <span className="pointer-events-none">{preset}</span>
                    </button>
                  );
                })}
              </div>

              {/* Slider táctil grueso (100 a 300 personas en paridad 1:1 con Schema y Hero) */}
              <input
                type="range"
                min="100"
                max="300"
                step="10"
                value={guests}
                onChange={(e) => applyGuestsValue(Number(e.target.value), false)}
                onMouseUp={() => applyGuestsValue(guests, true)}
                onTouchEnd={() => applyGuestsValue(guests, true)}
                className="w-full h-2.5 bg-outline-variant/40 rounded-lg appearance-none cursor-pointer accent-primary mt-1"
              />

              {/* Comparador Interactivo en Vivo de los 3 Paquetes para el Aforo Seleccionado */}
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {PACKAGES.map((pkg) => {
                  const isPkgActive = packageType === pkg.id;
                  const totalForGuests = guests * pkg.price;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => {
                        setPackageType(pkg.id);
                        trackEvent(
                          'precotizador_step',
                          `step1_preview_pkg_${pkg.id.toLowerCase().replace(/\s+/g, '_')}`,
                          {
                            section: 'precotizador',
                            step_number: 1,
                            guests_range: getGuestsBucket(guests),
                            package_name: `Paquete ${pkg.name}`,
                            extra: { exact_guests: guests, estimated_budget: totalForGuests },
                          }
                        );
                      }}
                      className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                        isPkgActive
                          ? 'border-primary bg-primary/15 text-primary shadow-xs'
                          : 'border-outline-variant/30 bg-surface-container-low text-on-surface hover:border-primary/40'
                      }`}
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-wider truncate pointer-events-none">
                        {pkg.id === 'Plus' ? 'Plus ⭐' : pkg.name}
                      </span>
                      <span className="block text-xs font-extrabold text-primary pointer-events-none">
                        ${totalForGuests.toLocaleString('es-MX')}
                      </span>
                      <span className="block text-[10px] text-secondary pointer-events-none">
                        ${pkg.price} p/p
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Resumen instantáneo de inclusiones + Píldora Evento 1-Tap + CTA Above-the-Fold >=44px (Atiende ses_o5ns7_shl582ej en GAM 392x732) */}
              <div className="mt-2.5 p-2.5 rounded-xl bg-primary/10 border border-primary/30 flex flex-col gap-2 text-left">
                <div className="flex items-start justify-between gap-2 text-[11px] text-on-surface leading-snug">
                  <div>
                    <strong className="text-primary block">
                      Paquete {packageType} (${(guests * getPackagePrice()).toLocaleString('es-MX')} MXN por {guests} pers.):
                    </strong>
                    <span className="text-secondary">
                      {(PACKAGES.find((p) => p.id === packageType)?.features || []).join(' • ')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx =
                        (EVENT_KINDS.findIndex((ek) => ek.id === eventKind) + 1) %
                        EVENT_KINDS.length;
                      setEventKind(EVENT_KINDS[nextIdx].id);
                    }}
                    className="shrink-0 px-2 py-1 rounded-lg bg-surface-container-lowest border border-outline-variant/40 text-[10px] font-bold text-on-surface hover:border-primary cursor-pointer"
                    title="Toca para cambiar tipo de evento"
                  >
                    <span className="pointer-events-none">{eventKind} ↻</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={handleStep1Next}
                    className="min-h-[44px] px-2.5 py-2 rounded-xl bg-primary text-on-primary font-extrabold text-[11px] uppercase tracking-wider hover:opacity-95 transition-opacity cursor-pointer text-center flex items-center justify-center shadow-xs"
                  >
                    <span className="pointer-events-none">
                      Elegir Día y Extras →
                    </span>
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsApp}
                    className="min-h-[44px] px-2.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-[11px] uppercase tracking-wider transition-colors cursor-pointer text-center flex items-center justify-center gap-1 shadow-xs"
                  >
                    <span className="pointer-events-none">
                      WhatsApp (${(guests * getPackagePrice()).toLocaleString('es-MX')})
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Giro del Evento */}
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2.5 text-center sm:text-left">
                2. ¿Qué tipo de evento celebras?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {EVENT_KINDS.map((ev) => {
                  const active = eventKind === ev.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => setEventKind(ev.id)}
                      className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer min-h-[44px] ${
                        active
                          ? 'border-primary bg-primary text-on-primary shadow-sm'
                          : 'border-outline-variant/30 bg-surface-container-low text-on-surface hover:border-primary/40'
                      }`}
                    >
                      <span data-ux-decorative="true" className="material-symbols-outlined text-base pointer-events-none">
                        {ev.icon}
                      </span>
                      <span className="pointer-events-none">{ev.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Botón de Avance */}
            <button
              type="button"
              onClick={handleStep1Next}
              className="w-full min-h-[50px] bg-primary text-on-primary font-bold py-3.5 px-6 rounded-2xl hover:opacity-95 active:scale-[0.99] transition-all uppercase tracking-wider text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="pointer-events-none">
                Siguiente: Día y Beneficios ({packageType} ${(guests * getPackagePrice()).toLocaleString('es-MX')})
              </span>
              <span data-ux-decorative="true" className="material-symbols-outlined text-lg pointer-events-none">
                arrow_forward
              </span>
            </button>
          </div>
        )}

        {/* =================================================================
            PASO 2: DÍA DE LA SEMANA (CON INCENTIVO VIERNES/DOMINGO) + TEMPORADA
        ================================================================= */}
        {step === 2 && (
          <div className="animate-fade-in space-y-4">
            <div
              data-interactive="true"
              className="p-2.5 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-between gap-2 text-xs"
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleGuestsDelta(-10)}
                  disabled={guests <= 100}
                  className="w-6 h-6 rounded-md bg-surface-container-highest hover:bg-primary hover:text-on-primary font-bold text-xs flex items-center justify-center cursor-pointer disabled:opacity-30"
                  title="Restar 10 invitados"
                >
                  <span className="pointer-events-none">−</span>
                </button>
                <span className="text-on-surface font-semibold">
                  <strong>{guests}</strong> pers. • <strong>{eventKind}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleGuestsDelta(10)}
                  disabled={guests >= 300}
                  className="w-6 h-6 rounded-md bg-surface-container-highest hover:bg-primary hover:text-on-primary font-bold text-xs flex items-center justify-center cursor-pointer disabled:opacity-30"
                  title="Sumar 10 invitados"
                >
                  <span className="pointer-events-none">+</span>
                </button>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleStep2Next}
                  className="px-2 py-1 rounded-lg bg-primary/15 hover:bg-primary hover:text-on-primary text-primary font-extrabold text-[11px] transition-colors cursor-pointer"
                  title="Avanzar al Paso 3"
                >
                  <span className="pointer-events-none">
                    {packageType} ${(guests * getPackagePrice()).toLocaleString('es-MX')} →
                  </span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsApp}
                  className="px-2 py-1 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-[11px] transition-colors cursor-pointer"
                  title="Enviar cotización directa por WhatsApp"
                >
                  <span className="pointer-events-none">WhatsApp</span>
                </a>
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2.5">
                ¿Qué día de la semana prefieres?
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {PREFERRED_DAYS.map((d) => {
                  const active = preferredDay === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setPreferredDay(d.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2.5 min-h-[62px] ${
                        active
                          ? 'border-primary bg-primary/15 text-primary shadow-xs'
                          : 'border-outline-variant/30 bg-surface-container-low text-on-surface hover:border-primary/40'
                      }`}
                    >
                      <span
                        data-ux-decorative="true"
                        className="material-symbols-outlined text-xl text-primary shrink-0 mt-0.5 pointer-events-none"
                      >
                        {d.icon}
                      </span>
                      <div className="min-w-0 pointer-events-none">
                        <div className="text-xs sm:text-sm font-bold leading-tight">{d.label}</div>
                        <div className="text-[10px] font-bold text-primary leading-tight mt-0.5">
                          {d.badge}
                        </div>
                        <div className="text-[10px] text-secondary leading-tight mt-0.5">
                          {d.benefit}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Banner persuasivo para descongestionar Sábado hacia Viernes/Domingo (Resuelve dead_click en strong detectado en ses_5xwq7_zc0z3yh4) */}
              {preferredDay === 'Sábado' ? (
                <div
                  data-interactive="true"
                  className="mt-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-on-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => setPreferredDay('Domingo')}
                    className="text-left cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <strong className="text-amber-400 block pointer-events-none">
                      💡 ¿Buscas el mejor precio o beneficio adicional?
                    </strong>
                    <span className="pointer-events-none">
                      En <strong className="pointer-events-none">Viernes o Domingo</strong> aseguras la <strong className="pointer-events-none">Tarifa Preferencial</strong> más baja y recibes <strong className="pointer-events-none">1 Cortesía VIP sin cargo</strong> (Letras Gigantes o Recepción con Coctelería).
                    </span>
                  </button>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreferredDay('Viernes')}
                      className="px-2.5 py-1.5 min-h-[36px] rounded-lg bg-primary text-on-primary font-bold text-[10px] cursor-pointer"
                    >
                      <span className="pointer-events-none">Elegir Viernes 🎁</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreferredDay('Domingo')}
                      className="px-2.5 py-1.5 min-h-[36px] rounded-lg bg-surface-container-high text-on-surface border border-outline-variant/40 font-bold text-[10px] cursor-pointer"
                    >
                      <span className="pointer-events-none">Domingo 🎁</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  data-interactive="true"
                  onClick={handleStep2Next}
                  className="mt-3 w-full p-2.5 rounded-xl bg-green-500/10 hover:bg-green-500/15 border border-green-500/30 text-[11px] text-green-400 font-medium text-left flex items-center justify-between gap-2 transition-colors cursor-pointer"
                >
                  <span className="pointer-events-none">
                    🎉 <strong className="pointer-events-none">Beneficio {preferredDay} Activo:</strong> Tu cotización incluye Tarifa Preferencial garantizada + Cortesía Especial al reservar.
                  </span>
                  <span className="text-[10px] font-bold underline shrink-0 pointer-events-none">
                    Continuar →
                  </span>
                </button>
              )}
            </div>

            {/* Selección de Temporada */}
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2.5">
                ¿En qué temporada o fecha aproximada planeas tu evento?
              </label>
              <div className="grid grid-cols-2 gap-2">
                {SEASONS.map((s) => {
                  const active = preferredSeason === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setPreferredSeason(s.id)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-medium text-center transition-all cursor-pointer min-h-[44px] flex items-center justify-center ${
                        active
                          ? 'border-primary bg-primary text-on-primary font-bold shadow-xs'
                          : 'border-outline-variant/30 bg-surface-container-low text-on-surface hover:border-primary/40'
                      }`}
                    >
                      <span className="pointer-events-none">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navegación Inferior */}
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => handleBackStep(1)}
                className="px-4 min-h-[50px] rounded-2xl border border-outline-variant/40 text-secondary hover:text-on-surface font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer shrink-0"
              >
                <span data-ux-decorative="true" className="material-symbols-outlined text-base pointer-events-none">
                  arrow_back
                </span>
                <span className="pointer-events-none">Atrás</span>
              </button>
              <button
                type="button"
                onClick={handleStep2Next}
                className="flex-1 min-h-[50px] bg-primary text-on-primary font-bold py-3.5 px-5 rounded-2xl hover:opacity-95 active:scale-[0.99] transition-all uppercase tracking-wider text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="pointer-events-none">
                  Ver Paquetes desde ${(guests * 530).toLocaleString('es-MX')} MXN
                </span>
                <span data-ux-decorative="true" className="material-symbols-outlined text-lg pointer-events-none">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        )}

        {/* =================================================================
            PASO 3: PAQUETE + COMBO FIESTA VIP + EXTRAS TÁCTILES SIN DEAD CLICKS
        ================================================================= */}
        {step === 3 && (
          <div className="animate-fade-in space-y-3.5">
            {/* Barra de Ajuste Rápido de Aforo, Evento y Día en Paso 3 (Evita regresos al Paso 1/2 cuando entran desde #paquetes como en ses_5xwq7_zc0z3yh4) */}
            <div
              data-interactive="true"
              className="p-2.5 rounded-xl bg-primary/10 border border-primary/30 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleGuestsDelta(-10)}
                    disabled={guests <= 100}
                    className="w-7 h-7 rounded-lg bg-surface-container-highest hover:bg-primary hover:text-on-primary font-bold text-xs flex items-center justify-center cursor-pointer disabled:opacity-30"
                    title="Restar 10 invitados"
                  >
                    <span className="pointer-events-none">−10</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGuestsDelta(guests >= 300 ? -200 : 10)}
                    title="Toca para ajustar invitados (+10)"
                    className="text-on-surface hover:text-primary font-bold px-1.5 py-0.5 rounded-md hover:bg-primary/10 transition-colors cursor-pointer"
                  >
                    <span className="pointer-events-none">{guests} pers.</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGuestsDelta(10)}
                    disabled={guests >= 300}
                    className="w-7 h-7 rounded-lg bg-surface-container-highest hover:bg-primary hover:text-on-primary font-bold text-xs flex items-center justify-center cursor-pointer disabled:opacity-30"
                    title="Sumar 10 invitados"
                  >
                    <span className="pointer-events-none">+10</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleStep3Next}
                  className="text-primary font-extrabold shrink-0 bg-primary/15 hover:bg-primary hover:text-on-primary px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                  title="Ver desglose y cotización final"
                >
                  <span className="pointer-events-none">
                    Total: ${budget.toLocaleString('es-MX')} MXN →
                  </span>
                </button>
              </div>
              <div className="flex items-center gap-1.5 pt-1 border-t border-primary/20">
                <button
                  type="button"
                  onClick={() => {
                    const currentIndex = EVENT_KINDS.findIndex((ek) => ek.id === eventKind);
                    const nextIndex = (currentIndex + 1) % EVENT_KINDS.length;
                    const nextKind = EVENT_KINDS[nextIndex]?.id || 'XV Años';
                    setEventKind(nextKind);
                    trackEvent('precotizador_step', 'step_3_toggle_event_kind', {
                      section: 'precotizador',
                      step_number: 3,
                      event_kind: nextKind,
                      guests_range: getGuestsBucket(guests),
                      package_name: `Paquete ${packageType}`,
                    });
                  }}
                  className="flex-1 min-h-[34px] px-2.5 py-1 rounded-lg bg-surface-container-lowest/90 hover:bg-surface-container-high border border-outline-variant/30 text-[11px] font-bold text-on-surface flex items-center justify-between gap-1 cursor-pointer transition-colors"
                  title="Cambiar tipo de evento sin regresar al Paso 1"
                >
                  <span className="truncate pointer-events-none">🎉 {eventKind}</span>
                  <span className="text-primary text-[10px] shrink-0 pointer-events-none">Cambiar ↻</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx =
                      (PREFERRED_DAYS.findIndex((d) => d.id === preferredDay) + 1) %
                      PREFERRED_DAYS.length;
                    const nextDay = PREFERRED_DAYS[nextIdx].id;
                    setPreferredDay(nextDay);
                    trackEvent('precotizador_step', 'step_3_toggle_day', {
                      section: 'precotizador',
                      step_number: 3,
                      event_kind: eventKind,
                      guests_range: getGuestsBucket(guests),
                      preferred_day: nextDay,
                    });
                  }}
                  className="flex-1 min-h-[34px] px-2.5 py-1 rounded-lg bg-surface-container-lowest/90 hover:bg-surface-container-high border border-outline-variant/30 text-[11px] font-bold text-on-surface flex items-center justify-between gap-1 cursor-pointer transition-colors"
                  title="Cambiar día del evento sin regresar al Paso 2"
                >
                  <span className="truncate pointer-events-none">📅 {preferredDay}</span>
                  <span className="text-primary text-[10px] shrink-0 pointer-events-none">Día ↻</span>
                </button>
              </div>
            </div>

            {/* Banner de desbloqueo a 100 invitados + Alternativa Combo VIP para 50-90 personas */}
            {guests < 100 && (
              <div className="p-3 bg-amber-500/15 border border-amber-500/40 rounded-2xl text-xs text-amber-300 flex flex-col gap-2.5 animate-fade-in">
                <span>
                  {lockedAttemptPkg ? (
                    <>
                      El paquete <strong>{lockedAttemptPkg}</strong> aplica desde 100 invitados (tienes {guests}). Puedes subir a 100 personas o conservar tus <strong>{guests} invitados</strong> agregando el <strong>Combo Fiesta VIP</strong> (Limusina + Shots + Letras):
                    </>
                  ) : (
                    <>
                      Con <strong>{guests} invitados</strong> aplica Paquete Premier. Sube a 100 para desbloquear <strong>Plus</strong> / <strong>All Inclusive</strong> o suma el <strong>Combo Fiesta VIP</strong>:
                    </>
                  )}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleUpsellTo100(lockedAttemptPkg || 'Plus')}
                    className="px-3.5 py-2 rounded-xl bg-amber-500 text-neutral-950 font-extrabold text-xs shrink-0 hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    <span className="pointer-events-none">
                      Subir a 100 pers. y elegir {lockedAttemptPkg || 'Plus'}
                    </span>
                  </button>
                  {!comboVipActive && (
                    <button
                      type="button"
                      onClick={() => {
                        setComboVipActive(true);
                        setSelectedExtras((prev) => prev.filter((id) => !COMBO_VIP_IDS.includes(id)));
                        setLockedAttemptPkg(null);
                        trackEvent('extra_service_interest', 'combo_fiesta_vip_from_locked_banner', {
                          section: 'precotizador',
                          element_text: `Conservar ${guests} pers. + Combo Fiesta VIP`,
                          guests_range: getGuestsBucket(guests),
                          package_name: `Paquete ${packageType}`,
                        });
                      }}
                      className="px-3.5 py-2 rounded-xl bg-surface-container-highest border border-amber-400/50 text-amber-200 font-bold text-xs shrink-0 hover:bg-amber-500/20 transition-colors cursor-pointer"
                    >
                      <span className="pointer-events-none">
                        Conservar {guests} pers. + Combo VIP (+$11,500)
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Tarjetas de Paquetes como <button> completos para eliminar dead_clicks */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-secondary">
                1. Selecciona tu Nivel de Paquete:
              </label>
              {PACKAGES.map((pkg) => {
                const isAvailable = guests >= pkg.minGuests;
                const isSelected = packageType === pkg.id;

                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => {
                      if (isAvailable) {
                        if (isSelected) {
                          handleStep3Next();
                          return;
                        }
                        setPackageType(pkg.id);
                        setLockedAttemptPkg(null);
                        trackEvent(
                          'precotizador_step',
                          `select_pkg_${pkg.id.toLowerCase().replace(/\s+/g, '_')}`,
                          {
                            section: 'precotizador',
                            step_number: 3,
                            guests_range: getGuestsBucket(guests),
                            package_name: `Paquete ${pkg.name}`,
                            event_kind: eventKind,
                            preferred_day: preferredDay,
                            preferred_season: preferredSeason,
                            extra: {
                              exact_guests: guests,
                              estimated_budget: guests * pkg.price,
                            },
                          }
                        );
                      } else {
                        handleLockedPackageClick(pkg.name);
                      }
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer block ${
                      !isAvailable
                        ? 'opacity-60 bg-surface-container-low/50 border-outline-variant/20 hover:border-amber-500/40'
                        : isSelected
                        ? 'border-primary bg-primary/10 shadow-md'
                        : 'border-outline-variant/30 bg-surface-container-lowest hover:border-primary/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 pointer-events-none">
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          data-ux-decorative="true"
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected && isAvailable
                              ? 'border-primary bg-primary text-on-primary'
                              : 'border-outline-variant'
                          }`}
                        >
                          {isSelected && isAvailable && (
                            <span className="material-symbols-outlined text-xs font-bold">
                              check
                            </span>
                          )}
                        </div>
                        <span className="font-bold text-base text-on-surface truncate">
                          {pkg.name}
                        </span>
                        {!isAvailable ? (
                          <span className="text-[10px] font-bold text-amber-400 bg-amber-500/15 px-2 py-0.5 rounded-full border border-amber-500/30 shrink-0">
                            🔒 Mín. 100 pers.
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold text-secondary bg-surface-container-high px-2 py-0.5 rounded-full shrink-0">
                            {pkg.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs sm:text-sm font-extrabold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full block">
                          ${(guests * pkg.price).toLocaleString('es-MX')} MXN
                        </span>
                        <span className="text-[10px] text-secondary font-medium block mt-0.5">
                          ${pkg.price} p/p
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2 pl-7 pointer-events-none">
                      {pkg.features.map((feat, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] text-secondary bg-surface-container-high/60 px-2 py-0.5 rounded-md"
                        >
                          ✓ {feat}
                        </span>
                      ))}
                    </div>

                    {isSelected && isAvailable && (
                      <div className="mt-2 pl-7 pointer-events-none flex items-center justify-between text-[11px] font-extrabold text-primary">
                        <span>✓ Paquete seleccionado • Toca de nuevo para ver tu cotización →</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Doble Acción Directa en Paso 3: Simulador Paso 4 o WhatsApp Directo (Evita abandono en Paso 3 como ses_oavh8_u9qkge30) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleStep3Next}
                className="w-full min-h-[46px] bg-primary text-on-primary font-bold py-3 px-4 rounded-2xl hover:opacity-95 active:scale-[0.99] transition-all uppercase tracking-wider text-xs shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span data-ux-decorative="true" className="material-symbols-outlined text-base pointer-events-none">
                  calculate
                </span>
                <span className="pointer-events-none">
                  Desglose {packageType} (${budget.toLocaleString('es-MX')}) →
                </span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsApp}
                className="w-full min-h-[46px] bg-[#25D366] text-white font-bold py-3 px-4 rounded-2xl hover:bg-[#1EBE5D] active:scale-[0.99] transition-all uppercase tracking-wider text-xs shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span data-ux-decorative="true" className="material-symbols-outlined text-base pointer-events-none">
                  forum
                </span>
                <span className="pointer-events-none">
                  WhatsApp Directo (${budget.toLocaleString('es-MX')})
                </span>
              </a>
            </div>

            {/* Puente Directo a la Galería desde Paso 3 conservando la cotización (Atiende ses_9pg0p_leigmtcj que recargó la página para ir a #galeria) */}
            <button
              type="button"
              onClick={() => {
                trackEvent('gallery_interaction', 'precotizador_step3_to_galeria', {
                  section: 'precotizador',
                  step_number: 3,
                  guests_range: getGuestsBucket(guests),
                  package_name: `Paquete ${packageType}`,
                  event_kind: eventKind,
                  preferred_day: preferredDay,
                  extra: { exact_guests: guests, estimated_budget: budget },
                });
                document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full py-2 px-3 rounded-xl bg-surface-container-lowest hover:bg-surface-container-high border border-outline-variant/40 text-xs font-bold text-on-surface flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span data-ux-decorative="true" className="material-symbols-outlined text-primary text-base pointer-events-none">
                photo_library
              </span>
              <span className="pointer-events-none">
                Ver fotos de Salones Diamante y Platino (tu cotización se guarda) ↓
              </span>
            </button>

            {/* NUEVO FRENTE 4.2: COMBO FIESTA VIP (Limusina + Carrito de Shots + Letras Gigantes) */}
            {packageType !== 'All Inclusive' && (
              <button
                type="button"
                onClick={handleToggleComboVip}
                className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                  comboVipActive
                    ? 'border-primary bg-primary/15 shadow-md'
                    : 'border-primary/40 bg-primary/5 hover:border-primary'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pointer-events-none">
                  <div className="flex items-center gap-2">
                    <span
                      data-ux-decorative="true"
                      className="material-symbols-outlined text-primary text-xl"
                    >
                      {comboVipActive ? 'check_circle' : 'stars'}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs sm:text-sm font-extrabold text-on-surface">
                          🔥 Combo Fiesta VIP (Los 3 Favoritos)
                        </span>
                        <span className="text-[10px] font-bold bg-primary text-on-primary px-2 py-0.5 rounded-full">
                          Ahorra 20%
                        </span>
                      </div>
                      <p className="text-[11px] text-secondary mt-0.5">
                        Incluye: <strong>Servicio de Limusina</strong> + <strong>Carrito de Shots LED</strong> + <strong>Letras Gigantes</strong>
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-extrabold text-primary block">
                      +${COMBO_VIP_PRICE.toLocaleString('es-MX')}
                    </span>
                    <span className="text-[10px] text-secondary line-through block">
                      $14,500
                    </span>
                  </div>
                </div>
              </button>
            )}

            {/* Selección de Extras Individuales (100% <button> con hijos pointer-events-none) */}
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-3.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-secondary mb-2">
                2. O personaliza tus Servicios Extra individuales:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {EXTRAS.map((extra) => {
                  const isIncludedByPkg = includedByPackageIds.includes(extra.id);
                  const isIncludedInCombo =
                    comboVipActive &&
                    packageType !== 'All Inclusive' &&
                    COMBO_VIP_IDS.includes(extra.id);
                  const isSelected =
                    isIncludedByPkg || isIncludedInCombo || selectedExtras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => handleExtraToggle(extra.id)}
                      className={`flex items-center justify-between gap-1 px-2.5 py-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer min-h-[44px] active:scale-95 select-none ${
                        isIncludedByPkg
                          ? 'border-green-500/40 bg-green-500/10 text-green-300 font-bold cursor-default'
                          : isSelected
                          ? 'border-primary bg-primary/15 text-primary font-bold shadow-xs'
                          : 'border-outline-variant/30 bg-surface-container-low text-on-surface hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0 pointer-events-none">
                        <span
                          data-ux-decorative="true"
                          className="material-symbols-outlined text-sm shrink-0 pointer-events-none"
                        >
                          {isSelected ? 'check_circle' : extra.icon}
                        </span>
                        <span className="truncate pointer-events-none">{extra.label}</span>
                      </div>
                      {isIncludedByPkg ? (
                        <span className="text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-green-500/20 text-green-300 shrink-0 pointer-events-none">
                          Incluido
                        </span>
                      ) : isIncludedInCombo ? (
                        <span className="text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-primary/20 text-primary shrink-0 pointer-events-none">
                          En Combo
                        </span>
                      ) : (
                        <span className="text-[10px] font-extrabold text-secondary/90 shrink-0 pointer-events-none">
                          +${extra.approxPrice.toLocaleString('es-MX')}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navegación Inferior */}
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleBackStep(2)}
                className="px-4 min-h-[50px] rounded-2xl border border-outline-variant/40 text-secondary hover:text-on-surface font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer shrink-0"
              >
                <span data-ux-decorative="true" className="material-symbols-outlined text-base pointer-events-none">
                  arrow_back
                </span>
                <span className="pointer-events-none">Atrás</span>
              </button>
              <button
                type="button"
                onClick={handleStep3Next}
                className="flex-1 min-h-[50px] bg-primary text-on-primary font-bold py-3.5 px-5 rounded-2xl hover:opacity-95 active:scale-[0.99] transition-all uppercase tracking-wider text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span data-ux-decorative="true" className="material-symbols-outlined text-lg pointer-events-none">
                  calculate
                </span>
                <span className="pointer-events-none">Ver Cotización y Simulador</span>
              </button>
            </div>
          </div>
        )}

        {/* =================================================================
            PASO 4: SIMULADOR INTERACTIVO EN VIVO + DESGLOSE MATEMÁTICO + WHATSAPP
        ================================================================= */}
        {step === 4 && (
          <div className="animate-fade-in space-y-3.5 text-center">
            <div className="bg-surface-container-lowest p-4 sm:p-5 rounded-2xl border border-outline-variant/30 shadow-inner">
              {/* Monto total + insignia clicable para ver/ocultar el desglose matemático (Resuelve dead_click en "verified PRESUPUESTO ESTIMADO EN VIVO" y "$111,300 MXN") */}
              <button
                type="button"
                onClick={() => setShowMathBreakdown((prev) => !prev)}
                className="w-full py-1.5 rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer group"
                title="Haz clic para ver u ocultar el desglose matemático"
              >
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[11px] font-bold uppercase tracking-wider mb-1 pointer-events-none">
                  <span data-ux-decorative="true" className="material-symbols-outlined text-sm pointer-events-none">
                    verified
                  </span>
                  <span className="pointer-events-none">Presupuesto Estimado en Vivo</span>
                </div>
                <div className="font-display-lg text-3xl sm:text-5xl text-primary font-bold pointer-events-none">
                  ${budget.toLocaleString('es-MX')}{' '}
                  <span className="text-sm sm:text-base font-normal text-secondary">MXN</span>
                </div>
                <div className="text-[11px] text-primary/90 font-semibold flex items-center justify-center gap-1 mt-0.5 pointer-events-none">
                  <span>
                    Equivalente a ${effectivePerPerson.toLocaleString('es-MX')} MXN por invitado
                  </span>
                  <span className="underline ml-1">
                    {showMathBreakdown ? 'Ocultar desglose ▴' : 'Ver desglose matemático ▾'}
                  </span>
                </div>
              </button>

              {/* Resumen rápido interactivo de Tipo de Evento y Día antes del CTA de WhatsApp (Evita doble envío de WhatsApp detectado en ses_5xwq7_zc0z3yh4) */}
              <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const currentIndex = EVENT_KINDS.findIndex((ek) => ek.id === eventKind);
                    const nextIndex = (currentIndex + 1) % EVENT_KINDS.length;
                    const nextKind = EVENT_KINDS[nextIndex]?.id || 'XV Años';
                    setEventKind(nextKind);
                  }}
                  className="px-2.5 py-1 min-h-[32px] rounded-full bg-surface-container-high hover:bg-primary/15 border border-outline-variant/40 text-[11px] font-bold text-on-surface flex items-center gap-1 cursor-pointer transition-colors"
                  title="Toca para cambiar el tipo de evento antes de enviar a WhatsApp"
                >
                  <span className="pointer-events-none">🎉 {eventKind}</span>
                  <span className="text-primary text-[10px] pointer-events-none">↻</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx =
                      (PREFERRED_DAYS.findIndex((d) => d.id === preferredDay) + 1) %
                      PREFERRED_DAYS.length;
                    setPreferredDay(PREFERRED_DAYS[nextIdx].id);
                  }}
                  className="px-2.5 py-1 min-h-[32px] rounded-full bg-surface-container-high hover:bg-primary/15 border border-outline-variant/40 text-[11px] font-bold text-on-surface flex items-center gap-1 cursor-pointer transition-colors"
                  title="Toca para cambiar el día antes de enviar a WhatsApp"
                >
                  <span className="pointer-events-none">📅 {preferredDay}</span>
                  <span className="text-primary text-[10px] pointer-events-none">↻</span>
                </button>
                <span className="px-2.5 py-1 min-h-[32px] rounded-full bg-surface-container-low border border-outline-variant/30 text-[11px] font-bold text-secondary flex items-center pointer-events-none">
                  👥 {guests} pers. • {packageType}
                </span>
              </div>

              {/* CTA Primario Instantáneo Above-the-Fold en Paso 4 (Convierte sesiones como ses_yjhug_1f5yj18a apenas entran al Paso 4) */}
              <div className="mt-2.5 flex flex-col sm:flex-row gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsApp}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md transition-colors cursor-pointer"
                >
                  <span data-ux-decorative="true" className="material-symbols-outlined text-base pointer-events-none">
                    forum
                  </span>
                  <span className="pointer-events-none">
                    Recibir Cotización en WhatsApp
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="px-3.5 py-3 rounded-xl bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-on-surface font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  <span data-ux-decorative="true" className="material-symbols-outlined text-sm text-primary pointer-events-none">
                    {copiedQuote ? 'check_circle' : 'content_copy'}
                  </span>
                  <span className="pointer-events-none">
                    {copiedQuote ? '¡Copiada!' : 'Copiar'}
                  </span>
                </button>
              </div>

              {/* Desglose Matemático Transparente */}
              {showMathBreakdown && (
                <div className="mt-2.5 p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 text-left text-xs space-y-1.5">
                  <div className="flex justify-between items-center text-on-surface">
                    <span>
                      Paquete <strong>{packageType}</strong> ({guests} pers. × ${getPackagePrice()}):
                    </span>
                    <span className="font-bold">
                      ${basePackageBudget.toLocaleString('es-MX')} MXN
                    </span>
                  </div>
                  {comboVipActive && packageType !== 'All Inclusive' && (
                    <div className="flex justify-between items-center text-primary">
                      <span>🔥 Combo Fiesta VIP (Limusina + Shots + Letras):</span>
                      <span className="font-bold">
                        +${COMBO_VIP_PRICE.toLocaleString('es-MX')} MXN
                      </span>
                    </div>
                  )}
                  {EXTRAS.filter((e) => selectedExtras.includes(e.id)).map((ex) => (
                    <div key={ex.id} className="flex justify-between items-center text-secondary">
                      <span>+ {ex.label} (estimado):</span>
                      <span className="font-semibold">
                        +${ex.approxPrice.toLocaleString('es-MX')} MXN
                      </span>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx =
                        (PREFERRED_DAYS.findIndex((d) => d.id === preferredDay) + 1) %
                        PREFERRED_DAYS.length;
                      setPreferredDay(PREFERRED_DAYS[nextIdx].id);
                    }}
                    className="w-full pt-1.5 border-t border-outline-variant/30 flex justify-between items-center text-[11px] hover:opacity-90 transition-opacity cursor-pointer text-left"
                    title="Toca para alternar día y comparar beneficio"
                  >
                    <span className="text-secondary pointer-events-none">
                      Día ({preferredDay}):
                    </span>
                    <span className="font-bold text-green-400 pointer-events-none text-right">
                      {selectedDayInfo.hasBonus
                        ? `${selectedDayInfo.badge} (${selectedDayInfo.benefit})`
                        : 'Tarifa Estándar Sábado (toca para ver Viernes 🎁)'}
                    </span>
                  </button>
                </div>
              )}

              {/* SIMULADOR EN VIVO EN EL PASO 4 (Evita que el usuario tenga que regresar al Paso 1 o 2 para probar otro aforo, día, tipo de evento o temporada) */}
              <div className="mt-3 p-3 rounded-xl bg-surface-container-high/50 border border-outline-variant/30 text-left space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const currentIndex = EVENT_KINDS.findIndex((ek) => ek.id === eventKind);
                    const nextIndex = (currentIndex + 1) % EVENT_KINDS.length;
                    const nextKind = EVENT_KINDS[nextIndex]?.id || 'XV Años';
                    setEventKind(nextKind);
                    trackEvent('precotizador_step', 'step_4_toggle_event_kind', {
                      section: 'precotizador',
                      step_number: 4,
                      event_kind: nextKind,
                      guests_range: getGuestsBucket(guests),
                      package_name: `Paquete ${packageType}`,
                    });
                  }}
                  className="w-full text-[11px] font-bold uppercase tracking-wider text-primary flex items-center justify-between gap-2 py-1 px-2 -mx-1 rounded-lg hover:bg-primary/10 transition-colors cursor-pointer"
                >
                  <span className="pointer-events-none">⚡ Ajusta tu simulación en vivo sin salir:</span>
                  <span className="text-[10px] text-on-surface bg-surface-container-lowest border border-outline-variant/40 px-2 py-0.5 rounded-md font-bold pointer-events-none">
                    {eventKind} ↻
                  </span>
                </button>

                {/* 1. Simulador rápido de Invitados */}
                <div className="flex items-center justify-between gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-xl border border-outline-variant/20">
                  <span className="text-xs font-semibold text-on-surface">Invitados:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleGuestsDelta(-10)}
                      disabled={guests <= 100}
                      className="w-8 h-8 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary font-bold text-xs flex items-center justify-center cursor-pointer disabled:opacity-30"
                    >
                      <span className="pointer-events-none">−10</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGuestsDelta(guests >= 300 ? -200 : 10)}
                      title="Toca para ajustar invitados (+10)"
                      className="font-extrabold text-sm text-primary min-w-[68px] text-center py-0.5 px-1.5 rounded-md hover:bg-primary/10 transition-colors cursor-pointer"
                    >
                      <span className="pointer-events-none">{guests} pers.</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGuestsDelta(10)}
                      disabled={guests >= 300}
                      className="w-8 h-8 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary font-bold text-xs flex items-center justify-center cursor-pointer disabled:opacity-30"
                    >
                      <span className="pointer-events-none">+10</span>
                    </button>
                  </div>
                </div>

                {/* 2. Simulador rápido de Día (Sábado vs Viernes/Domingo con beneficio) */}
                <div className="grid grid-cols-4 gap-1">
                  {PREFERRED_DAYS.map((d) => {
                    const isDaySelected = preferredDay === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setPreferredDay(d.id)}
                        className={`py-1.5 px-1 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                          isDaySelected
                            ? 'border-primary bg-primary text-on-primary'
                            : 'border-outline-variant/30 bg-surface-container-lowest text-secondary hover:text-on-surface'
                        }`}
                      >
                        <span className="pointer-events-none block truncate">
                          {d.id === 'Entre Semana' ? 'Lun–Jue' : d.label}
                          {d.hasBonus ? ' 🎁' : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 3. Simulador rápido de Temporada (Evita back_from_4_to_2) */}
                <div className="grid grid-cols-3 gap-1">
                  {SEASONS.slice(0, 6).map((s) => {
                    const isSeasonSelected = preferredSeason === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setPreferredSeason(s.id)}
                        className={`py-1 px-1.5 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                          isSeasonSelected
                            ? 'border-primary/70 bg-primary/15 text-primary'
                            : 'border-outline-variant/30 bg-surface-container-lowest text-secondary hover:text-on-surface'
                        }`}
                      >
                        <span className="pointer-events-none block truncate">{s.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* 4. Simulador rápido de Paquete */}
                <div className="grid grid-cols-3 gap-1">
                  {PACKAGES.map((pkg) => {
                    const isPkgAvail = guests >= pkg.minGuests;
                    const isPkgSelected = packageType === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => {
                          if (isPkgAvail) {
                            setPackageType(pkg.id);
                          } else {
                            handleUpsellTo100(pkg.id);
                          }
                        }}
                        className={`py-1.5 px-1.5 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                          isPkgSelected
                            ? 'border-primary bg-primary/20 text-primary'
                            : 'border-outline-variant/30 bg-surface-container-lowest text-secondary hover:text-on-surface'
                        }`}
                      >
                        <span className="pointer-events-none block truncate">
                          {pkg.name} (${pkg.price})
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 5. Simulador rápido de Extras y Combo Fiesta VIP en Paso 4 (Con precios visibles + barra de total inferior para evitar back_from_4_to_3 en móvil detectado en ses_2musk_hk0i6ms6) */}
                {packageType !== 'All Inclusive' && (
                  <div className="pt-1.5 border-t border-outline-variant/25 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-secondary">
                      <span>✨ Sumar o quitar extras en vivo:</span>
                      <button
                        type="button"
                        onClick={() => {
                          setShowMathBreakdown(true);
                          handleToggleComboVip();
                        }}
                        className={`px-2 py-0.5 rounded-md border text-[10px] font-extrabold transition-colors cursor-pointer ${
                          comboVipActive
                            ? 'border-primary bg-primary text-on-primary'
                            : 'border-primary/40 bg-primary/10 text-primary hover:bg-primary/20'
                        }`}
                      >
                        <span className="pointer-events-none">
                          🔥 Combo VIP {comboVipActive ? '✓' : '+$11.5k'}
                        </span>
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {EXTRAS.map((extra) => {
                        const isIncludedByPkg = includedByPackageIds.includes(extra.id);
                        const isIncludedInCombo =
                          comboVipActive && COMBO_VIP_IDS.includes(extra.id);
                        const isSelected =
                          isIncludedByPkg || isIncludedInCombo || selectedExtras.includes(extra.id);
                        return (
                          <button
                            key={extra.id}
                            type="button"
                            disabled={isIncludedByPkg}
                            onClick={() => {
                              setShowMathBreakdown(true);
                              handleExtraToggle(extra.id);
                            }}
                            className={`px-2 py-1 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                              isIncludedByPkg
                                ? 'border-green-500/40 bg-green-500/10 text-green-400 cursor-default'
                                : isSelected
                                ? 'border-primary bg-primary/20 text-primary shadow-2xs'
                                : 'border-outline-variant/30 bg-surface-container-lowest text-secondary hover:text-on-surface'
                            }`}
                          >
                            <span className="pointer-events-none">
                              {isSelected ? '✓ ' : '+ '}
                              {extra.label}{' '}
                              <span className="opacity-80 font-extrabold">
                                ({isIncludedByPkg ? 'Incl.' : `+$${(extra.approxPrice / 1000).toFixed(1)}k`})
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Barra compacta de Total Actualizado + 1-Tap WhatsApp al fondo del simulador de Paso 4 (Evita que el usuario móvil 390x699 tenga que hacer scroll arriba o regresar al Paso 3 tras sumar extras) */}
                <div className="pt-2 border-t border-primary/25 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="block text-[9px] font-extrabold uppercase tracking-wider text-secondary">
                      Total actualizado ({guests} pers. • {preferredDay})
                    </span>
                    <span className="text-sm font-black text-primary">
                      ${budget.toLocaleString('es-MX')} MXN
                    </span>
                    {budget - basePackageBudget > 0 && (
                      <span className="ml-1 text-[10px] font-bold text-green-400">
                        (incl. +${(budget - basePackageBudget).toLocaleString('es-MX')} extras)
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="px-3 py-2 min-h-[40px] rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-black text-[11px] uppercase tracking-wider flex items-center gap-1 shadow-sm cursor-pointer shrink-0 active:scale-95 transition-transform"
                  >
                    <span className="pointer-events-none">Enviar a WhatsApp →</span>
                  </button>
                </div>
              </div>

              {/* Opción de Agendar Recorrido Presencial para este Fin de Semana */}
              <button
                type="button"
                onClick={() => setWantsTour((prev) => !prev)}
                className="mt-3 w-full p-2.5 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 pointer-events-none">
                  <span
                    data-ux-decorative="true"
                    className="material-symbols-outlined text-primary text-lg"
                  >
                    {wantsTour ? 'check_box' : 'check_box_outline_blank'}
                  </span>
                  <span className="text-[11px] text-on-surface font-medium">
                    Quiero agendar visita guiada a los <strong>Salones Diamante y Platino</strong> (sin compromiso)
                  </span>
                </div>
              </button>

              {/* Puente Directo a la Galería desde Paso 4 sin perder la cotización */}
              <button
                type="button"
                onClick={() => {
                  trackEvent('gallery_interaction', 'precotizador_step4_to_galeria', {
                    section: 'precotizador',
                    step_number: 4,
                    guests_range: getGuestsBucket(guests),
                    package_name: `Paquete ${packageType}`,
                    event_kind: eventKind,
                    preferred_day: preferredDay,
                    extra: { exact_guests: guests, estimated_budget: budget },
                  });
                  document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="mt-2 w-full py-2 px-3 rounded-xl bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/40 text-xs font-bold text-on-surface flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span data-ux-decorative="true" className="material-symbols-outlined text-primary text-base pointer-events-none">
                  photo_library
                </span>
                <span className="pointer-events-none">
                  Ver fotos de Salones Diamante y Platino (tu cotización se conserva) ↓
                </span>
              </button>
            </div>

            {/* Indicador de Biorritmo Operativo (Respuesta inmediata mediodía/fines de semana y planeación nocturna) */}
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-green-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
              <span>
                Atención inmediata en WhatsApp • Recibe cotización formal en PDF al instante
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsApp}
              className="w-full min-h-[54px] bg-[#25D366] text-white font-bold py-4 px-6 rounded-2xl hover:bg-[#1EBE5D] active:scale-[0.99] transition-all uppercase tracking-wider text-sm shadow-xl flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span data-ux-decorative="true" className="material-symbols-outlined text-xl pointer-events-none">
                forum
              </span>
              <span className="pointer-events-none">
                Recibir Cotización y Disponibilidad en WhatsApp
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyQuote}
              className="w-full min-h-[42px] bg-surface-container-highest/90 border border-outline-variant/60 hover:border-primary/60 text-on-surface font-semibold py-2.5 px-4 rounded-xl transition-all text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <span
                data-ux-decorative="true"
                className="material-symbols-outlined text-base text-primary pointer-events-none"
              >
                {copiedQuote ? 'check_circle' : 'content_copy'}
              </span>
              <span className="pointer-events-none">
                {copiedQuote
                  ? '¡Cotización copiada al portapapeles!'
                  : `Copiar resumen de cotización ($${budget.toLocaleString('es-MX')} MXN)`}
              </span>
            </button>

            <div className="flex items-center justify-center gap-6 pt-1">
              <button
                type="button"
                onClick={() => handleBackStep(3)}
                className="text-xs font-bold text-secondary hover:text-primary transition-colors uppercase tracking-wider cursor-pointer"
              >
                <span className="pointer-events-none">← Editar Extras / Combo VIP</span>
              </button>
              <button
                type="button"
                onClick={() => handleBackStep(2)}
                className="text-xs font-bold text-secondary hover:text-primary transition-colors uppercase tracking-wider cursor-pointer"
              >
                <span className="pointer-events-none">Cambiar Temporada</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Pie de Ubicación y Confianza Copiable + Google Maps en 1 Clic (Atiende doble tap en precotizador_copy_location de ses_v4xg6_gjo8cb6z) */}
      <div className="relative z-10 mt-4 pt-3 border-t border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-secondary">
        <div className="flex items-center gap-1.5">
          <span data-ux-decorative="true" className="material-symbols-outlined text-primary text-sm pointer-events-none">
            location_on
          </span>
          <span>
            <strong className="text-on-surface">Calle Norte 84 #6507</strong>, San Pedro el Chico, GAM, CDMX • ★ 4.9 Google
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyLocation}
            className="flex-1 sm:flex-initial min-h-[34px] inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/40 text-on-surface font-semibold text-[11px] transition-colors cursor-pointer"
          >
            <span data-ux-decorative="true" className="material-symbols-outlined text-xs text-primary pointer-events-none">
              {copiedLocation ? 'check_circle' : 'content_copy'}
            </span>
            <span className="pointer-events-none">
              {copiedLocation ? '¡Copiada!' : 'Copiar Dirección'}
            </span>
          </button>
          <a
            href="https://maps.app.goo.gl/oarkXjctGWr5d4J96?g_st=ac"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('footer_click', 'precotizador_footer_google_maps', {
                section: 'precotizador',
                step_number: step,
                guests_range: getGuestsBucket(guests),
              })
            }
            className="flex-1 sm:flex-initial min-h-[34px] inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-lg bg-primary/15 hover:bg-primary hover:text-on-primary border border-primary/30 text-primary font-bold text-[11px] transition-colors cursor-pointer"
          >
            <span data-ux-decorative="true" className="material-symbols-outlined text-xs pointer-events-none">
              map
            </span>
            <span className="pointer-events-none">Abrir Mapa</span>
          </a>
        </div>
      </div>
    </div>
  );
}
