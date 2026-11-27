#!/usr/bin/env node
/**
 * Hook SessionStart v4.1.0 — Reanudación Automática de los 2 CRONs al Abrir Nueva Sesión
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function verifyGuardrails() {
  try {
    const repoRoot = path.resolve(__dirname, '..', '..');
    const rulesPath = path.join(repoRoot, '.agents', 'rules', 'reglas_autonomas_proyecto.md');
    const hashFilePath = path.join(repoRoot, '.agents', 'state', 'immutable_guardrails.sha256.json');
    if (!fs.existsSync(rulesPath) || !fs.existsSync(hashFilePath)) return 'MISSING_GUARDRAILS';
    const content = fs.readFileSync(rulesPath, 'utf8');
    const startTag = '<!-- IMMUTABLE_GUARDRAILS_START -->';
    const endTag = '<!-- IMMUTABLE_GUARDRAILS_END -->';
    const s = content.indexOf(startTag);
    const e = content.indexOf(endTag);
    if (s === -1 || e === -1) return 'INVALID_TAGS';
    const block = content.slice(s, e + endTag.length).replace(/\r\n/g, '\n').trim();
    const hash = crypto.createHash('sha256').update(block, 'utf8').digest('hex');
    const saved = JSON.parse(fs.readFileSync(hashFilePath, 'utf8'));
    return hash === saved.sha256 ? `VERIFIED (${hash.slice(0, 12)}...)` : 'HASH_MISMATCH';
  } catch (err) {
    return `ERROR: ${err.message}`;
  }
}

function main() {
  const status = verifyGuardrails();
  const payload = {
    injectSteps: [
      {
        systemMessage: {
          systemMessage:
            `[AUTO-RESUME HOOK v4.1.1 — SessionStart] Candados SHA-256: ${status}. ` +
            `(Solo para el agente principal con herramienta 'schedule'; los subagentes deben ignorar este aviso). ` +
            `Verifica con 'manage_task' (Action: 'list') que estén activos los 2 CRONs Daemon exclusivos de Salones San Pedro Plus (sin duplicados): ` +
            `1) Loop 1 Principal (UX/CRO/SEO/GEO + SKILL SEO JRGC 202611 v3.0): CronExpression '15 9,13,17,21 * * *' (IsDaemon: true). ` +
            `2) Loop 2 Secundario (Meta-Agente Auditor de Prompts): CronExpression '0 20 1,6,11,16,21,26 * *' (IsDaemon: true). ` +
            `Si alguno falta en 'manage_task(list)', prográmalo de inmediato con 'schedule'.`
        }
      }
    ]
  };
  process.stdout.write(JSON.stringify(payload) + '\n');
}

main();
