#!/usr/bin/env node
/**
 * Hook PreInvocation v4.1.1 — Detector Estricto de Aviso de Reinicio de Servidor de Antigravity
 */
const fs = require('fs');

function main() {
  let raw = '';
  try {
    raw = fs.readFileSync(0, 'utf8');
  } catch {}

  let input = {};
  try {
    input = raw ? JSON.parse(raw) : {};
  } catch {}

  const lastInput = String(input.lastUserInput || '');
  const isGenuineServerRestartNotice =
    lastInput.includes('[Notice] All your background tasks have been stopped due to server restart') &&
    Number(input.invocationNum || 0) <= 1;

  if (isGenuineServerRestartNotice) {
    process.stdout.write(
      JSON.stringify({
        injectSteps: [
          {
            systemMessage: {
              systemMessage:
                '[AUTO-RESUME HOOK v4.1.1 — Server Restart Notice] Verifica manage_task(Action: "list") y registra sin duplicidades los 2 CRONs Daemon oficiales con schedule: (1) Loop 1 Principal "15 9,13,17,21 * * *" (IsDaemon: true) y (2) Loop 2 Secundario Meta-Auditor "0 20 1,6,11,16,21,26 * *" (IsDaemon: true).'
            }
          }
        ]
      }) + '\n'
    );
    return;
  }

  process.stdout.write(JSON.stringify({}) + '\n');
}

main();
