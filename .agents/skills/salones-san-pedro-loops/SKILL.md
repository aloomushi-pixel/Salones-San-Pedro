---
name: salones-san-pedro-loops
description: Runbook modular de los 2 Loops Autónomos de Salones San Pedro Plus bajo el Estándar Maestro v4.1.0 + SKILL SEO JRGC 202611 v3.0 (Loop 1 Principal de Autoperfeccionamiento Consciente UX/CRO/SEO/GEO y Loop 2 Secundario Meta-Agente Auditor de Prompts).
---

# 🧠 Skill Modular: Loops Autónomos de Salones San Pedro Plus (v4.1.0)

Activa esta skill cada vez que se dispare cualquiera de los **2 Loops Oficiales** del proyecto **Salones San Pedro Plus (`https://sanpedro.aionia.com.mx`)** o al reanudar operaciones tras un reinicio de sistema / Antigravity.

---

## 🔒 Paso 0 Obligatorio en Ambos Loops y en Reinicios: Candados `SHA-256` + Verificación de CRONs
1. Antes de ejecutar cualquier diagnóstico o edición:
   ```powershell
   node .agents/scripts/verify_immutable_guardrails.js --verify
   ```
   Si el código de salida es distinto de `0`, aborta inmediatamente y alerta al usuario.
2. Si el sistema o Antigravity acaba de reiniciarse, ejecuta `manage_task(Action: "list")` y asegúrate de que estén corriendo exactamente estos **2 CRONs Daemon (`IsDaemon: true`)** sin duplicados:
   - **Loop 1:** `CronExpression: "15 9,13,17,21 * * *"` (`IsDaemon: true`)
   - **Loop 2:** `CronExpression: "0 20 1,6,11,16,21,26 * *"` (`IsDaemon: true`)

---

## ⚡ LOOP 1 (Loop Principal): Autoperfeccionamiento Consciente UX + CRO + SEO + GEO + Monitores Autónomos
- **Horario Diurno (`CRON_TZ=America/Mexico_City`):** `15 9,13,17,21 * * *` (`09:15`, `13:15`, `17:15` y `21:15 hrs CDMX` — **Cero Madrugada**).
- **Enrutamiento de Modelo Sugerido:**
  - Pulso sin tráfico humano nuevo (`0` eventos): **Gemini 4 Hydrogen (`Low` / `Medium`)**.
  - Pulso con eventos humanos, mejoras Nivel 1–2 o sincronización SEO/GEO: **Gemini 4 Hydrogen (`High`)** o **Gemini 4 Argon / Carbon (`High`)**.

### Protocolo Paso a Paso del Loop 1 (Ahorro Máximo de Tokens):
1. **Corte Determinista en 1 Solo Comando (`Supabase v1/v2` + `Google Search Console` + `SKILL SEO JRGC 202611`):**
   ```powershell
   node .agents/skills/skill-seo-jrgc-202611/scripts/audit_seo_jrgc.mjs https://sanpedro.aionia.com.mx
   node .agents/scripts/audit_live_telemetry_and_gsc.mjs
   ```
   - **Esquema Exacto de `public.analytics_events` (Cero Errores HTTP 400):**
     - Columnas válidas: `id`, `event_type`, `source`, `path`, `user_agent`, `created_at` (no existen `metadata` ni `event_data`).
     - Para insertar la marca de agua del ciclo (`autonomous_evolution_log`), enviar `{ event_type: 'autonomous_evolution_log', source: '<version>:<status>', path: '/admin#autonomous-evolution', user_agent: JSON.stringify(cyclePayload) }`.
   - **Evaluar Señales UX / CRO y Heurísticas Validadas (Meta-Auditoría #3):**
     - `dead_click`, `rage_click`, `text_copy`, `scroll_return_prices`, `exit_intent`, áreas táctiles móviles (`>= 44×44 px`) y paridad `1:1` de capacidad **`100 a 300 personas`** en `Precotizador.tsx` y `PaquetesInteractiveSection.tsx`.
     - **Navegación Libre `1–4` en Stepper Superior:** Mantener habilitadas las 4 pestañas de pasos del `Precotizador` (evita `rage_clicks` al volver al simulador).
     - **Cache-Busting por Nombre Versionado (`_v2.jpg`):** Al sustituir imágenes locales usadas en `<Image>` de Next.js, versionar el nombre de archivo para evitar la caché de disco de `4h` (`max-age=14400`) en móviles.
     - **Atribución Viral en `text_copy`:** Conservar en `handleCopyQuote` el enlace pre-llenado (`/?guests=N&pkg=X&utm_source=quote_share#precotizador`), Google Maps y WhatsApp.
     - **Sincronización Global de Presupuesto:** Conservar sincronizados con `sessionStorage['sanpedro_precotizador_draft_v1']` todos los visores (`#galeria` + Lightbox, `#tiktok-videos`, `#banquetes`, `#animacion`).
   - **Evaluar SEO y GEO bajo `SKILL SEO JRGC 202611 (v3.0)` (`.agents/skills/skill-seo-jrgc-202611/SKILL.md` + `.agents/references/seo-jrgc-contexto-proyecto.md`):**
     - **Higiene Automática:** Verificar `score === 100`, `<title> <= 60c`, `<meta description> <= 160c` sin plantillas repetidas, `max-image-preview:large`, paridad `1:1` de `NAP`, bloque *Fit / No-Fit*, `/pricing.md`, `/llms.txt`, `/llms-full.txt` y **cero clichés IA / datos no verificados (*Claim Gate*)**.
     - **Ciclo *Rankings Push* con Enfriamiento Obligatorio (`3–4` semanas):** En URLs en posiciones `8–20`, `4–7` comerciales o `1–5` con CTR bajo, aplicar **máximo `1` cambio SEO atribuible por ciclo**, registrar la línea base en `.agents/references/seo-jrgc-contexto-proyecto.md` y **respetar la ventana de enfriamiento de `3–4` semanas** antes de re-editar `<title>`/`<meta>`/`H1` de esa misma URL.
     - **Auto-enriquecimiento Continuo:** Actualizar `.agents/references/seo-jrgc-contexto-proyecto.md` con evidencia fechada y enviar cualquier promesa que requiera datos del dueño a **"Para hacer esto verdad"**.
2. **Clasificación bajo Gobernanza (Nivel 1 / 2 / 3):**
   - **Nivel 1 y Nivel 2 (100% retrocompatible):** Implementar, validar `0` errores con `npx tsc --noEmit`, hacer `git --literal-pathspecs add` + `git commit` + `git push origin main` y desplegar en Coolify (`jpgg3sovj8zh2mec0e54sfws`).
   - **Nivel 3 (Mayor / Arquitectónico / Comercial):** Registrar en `.agents/state/persistent_suggestions_queue.json` con estado `EN_ANALISIS_MAYOR`.
3. **Protocolo Anti-Spam de Correos (`Resend`) y Registro en Bitácora:**
   - Registrar siempre en `.agents/state/prompt_performance_ledger.jsonl`, `src/utils/autonomousEvolutionData.ts`, `AUTONOMOUS_EVOLUTION_LOG.md` y Supabase (`autonomous_evolution_log`).
   - **Regla Cero Spam:** En pulsos intermedios silenciosos (`09:15` o `17:15` con `0` eventos nuevos y `0` cambios), no enviar correo (`emailSent: false`); consolidar en los **máximo 2 cortes ejecutivos diarios (`13:15` y `21:15 CDMX`)** o al implementar mejoras (`IMPLEMENTED`), incluyendo siempre al final la **Tabla Persistente Completa de Pendientes por Resolver**.

---

## 🧬 LOOP 2 (Loop Secundario de Periodo Más Largo): Meta-Agente Auditor de Prompts (`meta-prompt-auditor`)
- **Horario Programado (`CRON_TZ=America/Mexico_City`):** `0 20 1,6,11,16,21,26 * *` (Días `1, 6, 11, 16, 21 y 26` de cada mes a las `20:00 hrs CDMX`, o cada `10` ciclos efectivos del Loop 1).
- **Protocolo Paso a Paso del Loop 2:**
  1. **Verificación Previa SHA-256:** `node .agents/scripts/verify_immutable_guardrails.js --verify`.
  2. **Auditoría Empírica:** Analizar `.agents/state/prompt_performance_ledger.jsonl`, `.agents/state/persistent_suggestions_queue.json` y `.agents/references/seo-jrgc-contexto-proyecto.md`.
  3. **Autoperfeccionamiento Local:** Refinar `.agents/rules/reglas_autonomas_proyecto.md` (**solo fuera del bloque `IMMUTABLE_GUARDRAILS`**), este `SKILL.md`, `.agents/scripts/audit_live_telemetry_and_gsc.mjs` y los 2 `sidecar.json` globales.
  4. **Autoperfeccionamiento Global:** Guardar respaldo fechado en `.agents/state/master_prompt_history/` y actualizar `C:\Users\info\Desktop\prompt_maestro_ecosistema_autonomo_universal.md`.
  5. **Verificación Posterior SHA-256 y Reporte de Diff:** Ejecutar `node .agents/scripts/verify_immutable_guardrails.js --verify`, hacer `git commit/push` y enviar reporte ejecutivo con el `diff` aplicado.
