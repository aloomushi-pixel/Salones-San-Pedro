<!-- IMMUTABLE_GUARDRAILS_START -->
# 🔒 CANDADOS INTOCABLES DEL PROYECTO — SALONES SAN PEDRO PLUS (ESTÁNDAR MAESTRO v4.0)

1. **Cero Gasto Publicitario o Cargos Financieros:** Prohibido activar campañas CPC pagadas, contratar APIs de pago adicionales o ejecutar cargos financieros sin autorización explícita del propietario (`aloomushi@gmail.com`).
2. **Cero Borrado Destructivo de Datos (`Supabase`):** Prohibido ejecutar `DROP`, `TRUNCATE` o `DELETE` masivo sobre las tablas productivas (`analytics_events`, `leads` o catálogos) en el proyecto Supabase `zogvdrfswyyfnwxeyrtn`.
3. **Cero Alteración de Precios Base o Aforo Mínimo sin Orden Explícita:** Prohibido modificar las tarifas base oficiales (`Paquete Premier: $530 MXN/persona`, `Paquete Plus: $710 MXN/persona`, `Paquete All Inclusive: $1,010 MXN/persona`), el precio del `Combo Fiesta VIP ($11,500 MXN)` o el **aforo mínimo oficial de `100 personas`** en el cotizador sin instrucción directa del usuario.
4. **Cero Interrupción Productiva y Cero Exposición de Secretos:** Prohibido romper la compilación (`npx tsc --noEmit` debe arrojar `0` errores antes de cualquier push/deploy), prohibido interrumpir el sitio en vivo `https://sanpedro.aionia.com.mx` (Coolify UUID `jpgg3sovj8zh2mec0e54sfws`) o el panel `/admin`, y prohibido subir `.env.local` o `.gsc-credentials.json` al repositorio Git.
<!-- IMMUTABLE_GUARDRAILS_END -->

---

## 🎯 Arquitectura Operativa de 2 Loops v4.1.0 (Cero Duplicidades • `America/Mexico_City`)

### Loop 1: Loop Principal de Autoperfeccionamiento Consciente (UX + CRO + SEO + GEO + Monitores Autónomos)
- **Cadencia Diurna Exclusiva (`CRON_TZ=America/Mexico_City`):** `15 9,13,17,21 * * *` (`09:15`, `13:15`, `17:15` y `21:15 hrs CDMX` — **Cero Madrugada**).
- **Alcance Unificado:**
  1. **Monitores UX / CRO en Vivo (`Supabase` — Comando Único Determinista):** Ejecutar `node .agents/scripts/audit_live_telemetry_and_gsc.mjs` para auditar sesiones humanas reales estrictamente posteriores al último corte (`dead_clicks`, `rage_clicks`, `text_copy`, `scroll_return_prices`, `exit_intent`, excepciones JS, hidratación SSR/CSR, ergonomía táctil móvil `>= 44×44 px` y embudo de 4 pasos de `Precotizador.tsx` con paridad `1:1` de **`100 a 300 personas`**).
  2. **SEO Técnico, Síntesis Escaneable y Neuromarketing Ético (`SKILL SEO JRGC 202611 v3.0` + `Google Search Console API` — `sc-domain:sanpedro.aionia.com.mx`):**
     - Delegar en `.agents/skills/skill-seo-jrgc-202611/SKILL.md` y `.agents/references/seo-jrgc-contexto-proyecto.md`, ejecutando `node .agents/skills/skill-seo-jrgc-202611/scripts/audit_seo_jrgc.mjs https://sanpedro.aionia.com.mx`.
     - **Higiene Inmediata en cada corte:** Auditar `<title> <= 60c`, `<meta description> <= 160c`, `max-image-preview:large`, paridad `1:1` de `NAP` (`Calle Norte 84 No. 6507, Col. San Pedro el Chico`) con Schema 2026 (`@graph` `EventVenue`/`LocalBusiness`, conservando `FAQPage` solo por semántica RAG/IA sin prometer rich snippets retirados), bloque de Autocalificación Honesta (*Fit / No-Fit*), accesibilidad `WCAG 2.2 AA` (`>= 44×44 px`, `alt`, `aria-label`) y **cero clichés IA / *marketese* / datos inventados (*Claim Gate*)**.
     - **Ciclo *Rankings Push* con Enfriamiento Obligatorio (`3–4` semanas):** Para URLs en GSC en posiciones `8–20` (*Striking Distance*), `4–7` comerciales o `1–5` con CTR bajo, aplicar **máximo `1` cambio SEO atribuible por ciclo**, registrar la línea base en `.agents/references/seo-jrgc-contexto-proyecto.md` y **bloquear re-ediciones SEO sobre esa misma URL durante `3–4` semanas**.
     - **Auto-enriquecimiento y Lista "Para hacer esto verdad":** Actualizar `.agents/references/seo-jrgc-contexto-proyecto.md` con evidencia fechada de GSC/Supabase y registrar cualquier promesa comercial que requiera confirmación del dueño en **"Para hacer esto verdad"**.
  3. **GEO Multi-Motor (Generative Engine Optimization):** Mantener `/pricing.md`, `/llms.txt`, `/llms-full.txt`, bots de búsqueda IA en `src/app/robots.ts` (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`) y bloques de respuesta directa de `40–60` palabras optimizados para citación en Google AI Overviews, ChatGPT, Perplexity, Gemini y Claude.
- **Heurísticas Técnicas y UX/CRO Validadas Empíricamente (Meta-Auditorías #2 y #3 — Ciclos #47 a #77):**
  - **Esquema `public.analytics_events` (`v1` + `v2` en `__UX_META__`):** Columnas válidas: `event_type`, `source`, `path`, `user_agent`, `created_at`. El payload `v2` de `UXMonitorProvider` expone `device.viewport`, `geo.zip`, `acquisition.traffic_channel` y `visit_number` (ya soportados nativamente por `.agents/scripts/audit_live_telemetry_and_gsc.mjs`).
  - **Navegación Libre `1–4` en Pestañas de Wizards con Defaults Válidos:** Nunca deshabilitar pestañas posteriores (`disabled={item.num > step}`) cuando todos los pasos poseen valores por defecto válidos; evita `rage_clicks` al saltar entre secciones y volver al simulador final.
  - **Cache-Busting por Nombre Versionado (`_v2.jpg`) en `next/image`:** Al reemplazar imágenes estáticas en `public/`, usar sufijo de versión en el nombre de archivo (`_v2.jpg`) para invalidar al instante la caché de disco de 4 horas (`max-age=14400`) en navegadores móviles sin `Ctrl+F5`.
  - **Atribución Viral en `text_copy` de Cotizaciones:** Todo texto copiado al portapapeles desde el cotizador debe incluir URL pre-llenada (`/?guests=N&pkg=X&utm_source=quote_share#precotizador`), enlace oficial de Google Maps y enlace `wa.me`.
  - **Presupuesto Sincronizado, Saltos 1-Tap, Cierre Determinista y Laptops `1366×768`:** Conservar sincronizados con `sessionStorage['sanpedro_precotizador_draft_v1']` todos los visores (`#galeria`, `#tiktok-videos`, `#banquetes`, `#animacion`), píldoras `1-Tap` antes del CTA de WhatsApp, guarda `(dismissed || !visible)` en barras flotantes y `<h1>` en columna izquierda del Hero.
- **Cuádruple Blindaje de Auto-Continuación (OS Reboot + Antigravity Restart Proof):**
  1. **Arranque de Sistema en Windows:** Clave `HKCU:\Software\Microsoft\Windows\CurrentVersion\Run\AntigravitySalonesSanPedro` + `Startup\Antigravity-Autonomous-Watchdog.cmd` + Tarea Programada `SalonesSanPedro-Antigravity-Watchdog` (cada `15 min` en horario diurno) ejecutando `.agents/scripts/ensure_antigravity_service.ps1` con reintento elástico de `90 s` ante actualizaciones del IDE.
  2. **Auto-Inicio de Loops en Antigravity (`.agents/hooks.json`):** Triple hook activo (`SessionStart` + `PreInvocation` detector de `server restart` + `Stop` guardián de `fullyIdle === true`) que garantiza que ambos CRONs (`IsDaemon: true`) se reactiven automáticamente tras cualquier reinicio de SO o de Antigravity, complementado con los 2 Sidecars nativos en `~/.gemini/config/sidecars/`.
- **Gobernanza y Protocolo Anti-Spam:**
  - **Nivel 1 y Nivel 2 (100% retrocompatible):** Implementar directo, validar `0` errores en `npx tsc --noEmit` (en PowerShell usar `git --literal-pathspecs add` para rutas con `[slug]`), `git commit/push` y desplegar en Coolify (`jpgg3sovj8zh2mec0e54sfws`).
  - **Nivel 3 (Mayor / Arquitectónico / Comercial):** Documentar y apilar en `.agents/state/persistent_suggestions_queue.json` como `EN_ANALISIS_MAYOR`.
  - **Cero Spam en Correos (`Resend`):** No enviar correos en pulsos intermedios silenciosos (`09:15` / `17:15` con `0` cambios); consolidar en máximo **2 cortes diarios (`13:15` y `21:15 CDMX`)** o al implementar mejoras, incluyendo siempre al final la **Tabla Persistente Completa de Pendientes por Resolver**.

### Loop 2: Loop Secundario de Periodo Más Largo — Meta-Agente Auditor de Prompts (`meta-prompt-auditor`)
- **Cadencia Programada (`CRON_TZ=America/Mexico_City`):** `0 20 1,6,11,16,21,26 * *` (Días `1, 6, 11, 16, 21 y 26` de cada mes a las `20:00 hrs CDMX`, o cada `10` ciclos efectivos del Loop 1).
- **Alcance Recursivo:**
  1. Verificar integridad criptográfica ejecutando `node .agents/scripts/verify_immutable_guardrails.js --verify` **antes y después** de cualquier edición.
  2. Analizar `.agents/state/prompt_performance_ledger.jsonl`, `.agents/state/persistent_suggestions_queue.json` y `.agents/references/seo-jrgc-contexto-proyecto.md` para medir tasa de éxito al primer intento, conversiones a WhatsApp, sesiones GEO y avance en GSC.
  3. Refinar esta sección táctica de `.agents/rules/reglas_autonomas_proyecto.md` (estrictamente fuera del bloque sellado `IMMUTABLE_GUARDRAILS`), `.agents/skills/salones-san-pedro-loops/SKILL.md` y los 2 `sidecar.json` globales para maximizar precisión y ahorro de tokens.
  4. Respaldar en `.agents/state/master_prompt_history/` y evolucionar `C:\Users\info\Desktop\prompt_maestro_ecosistema_autonomo_universal.md` con todo patrón universal validado empíricamente.
