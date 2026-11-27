#!/usr/bin/env node
/**
 * Hook PreInvocation v4.1.0 — Detector de Reinicio de Antigravity / Sistema Operativo en Conversaciones Activas
 * Cuando Antigravity se reinicia, envía un aviso de sistema indicando que las tareas en segundo plano se detuvieron.
 * Este hook detecta ese escenario e inyecta la instrucción determinista de reactivación inmediata.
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
  const isServerRestartNotice =
    /background tasks have been stopped|server restart|reinicio de sistema|reinicio de antigrav/i.test(
      lastInput
    );

  if (isServerRestartNotice) {
    process.stdout.write(
      JSON.stringify({
        injectSteps: [
          {
            systemMessage: {
              systemMessage:
                '[AUTO-RESUME HOOK v4.1.0 — Server/OS Restart Detected] Ejecuta inmediatamente manage_task(Action: "list") y vuelve a registrar sin duplicidades los 2 CRONs Daemon oficiales con schedule: (1) Loop 1 Principal "15 9,13,17,21 * * *" (IsDaemon: true) y (2) Loop 2 Secundario Meta-Auditor "0 20 1,6,11,16,21,26 * *" (IsDaemon: true).'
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
