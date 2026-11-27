#!/usr/bin/env node
/**
 * Hook Stop v4.1.0 — Guardián Anti-Caída de CRONs Daemon (Verifica fullyIdle === true)
 * En Antigravity, mientras los 2 CRONs con IsDaemon: true están vivos en segundo plano, fullyIdle es false.
 * Si por reinicio de servidor o de sistema los CRONs se detuvieron, fullyIdle pasa a true.
 * Este hook impide que el agente cierre el turno sin haber levantado primero ambos CRONs Daemon.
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

  if (
    input.fullyIdle === true &&
    !input.continuationActive &&
    input.terminationReason === 'NO_TOOL_CALL'
  ) {
    process.stdout.write(
      JSON.stringify({
        decision: 'continue',
        reason:
          '[AUTO-RESUME STOP GUARD v4.1.0] Se detectó fullyIdle=true (ningún CRON Daemon activo en esta sesión tras reinicio). Antes de terminar el turno, ejecuta manage_task(Action: "list") y programa inmediatamente con schedule los 2 CRONs Daemon oficiales: Loop 1 ("15 9,13,17,21 * * *", IsDaemon: true) y Loop 2 ("0 20 1,6,11,16,21,26 * *", IsDaemon: true).'
      }) + '\n'
    );
    return;
  }

  process.stdout.write(JSON.stringify({ decision: 'stop' }) + '\n');
}

main();
