#!/usr/bin/env node
/**
 * Hook Stop v4.1.2 — Guardián Anti-Caída de CRONs Daemon Basado en Eventos Reales de Transcript JSONL
 * Nota técnica de Antigravity: las tareas con IsDaemon: true no cambian fullyIdle a false.
 * Por ello, este hook inspecciona línea por línea transcriptPath:
 *  1) Confirma que sea conversación principal de usuario (existe source USER_EXPLICIT / type USER_INPUT).
 *  2) Ubica el último evento REAL de sistema (source==="SYSTEM" && content incluye sender=system + Notice de server restart).
 *  3) Verifica que existan registros REALES de arranque de ambos CRONs Daemon posteriores a dicho reinicio.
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

  if (input.continuationActive || input.terminationReason !== 'NO_TOOL_CALL') {
    process.stdout.write(JSON.stringify({ decision: 'stop' }) + '\n');
    return;
  }

  const transcriptPath = input.transcriptPath || '';
  if (!transcriptPath || !fs.existsSync(transcriptPath)) {
    process.stdout.write(JSON.stringify({ decision: 'stop' }) + '\n');
    return;
  }

  let lines = [];
  try {
    lines = fs.readFileSync(transcriptPath, 'utf8').split(/\r?\n/);
  } catch {
    process.stdout.write(JSON.stringify({ decision: 'stop' }) + '\n');
    return;
  }

  let isUserConversation = false;
  let lastRestartStep = -1;
  let lastLoop1Step = -1;
  let lastLoop2Step = -1;

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    if (!line) continue;

    if (!isUserConversation && line.includes('"USER_INPUT"')) {
      try {
        const obj = JSON.parse(line);
        if (obj.type === 'USER_INPUT') isUserConversation = true;
      } catch {}
    }

    if (
      line.includes('"SYSTEM_MESSAGE"') &&
      line.includes('All your background tasks have been stopped due to server restart')
    ) {
      try {
        const obj = JSON.parse(line);
        const c = String(obj.content || '');
        if (
          obj.source === 'SYSTEM' &&
          obj.type === 'SYSTEM_MESSAGE' &&
          c.includes('sender=system') &&
          c.includes('[Notice] All your background tasks have been stopped due to server restart')
        ) {
          lastRestartStep = typeof obj.step_index === 'number' ? obj.step_index : idx;
        }
      } catch {}
    }

    if (line.includes('Tool is running as a background task with task id:')) {
      try {
        const obj = JSON.parse(line);
        const c = String(obj.content || '');
        if (obj.source === 'MODEL' && obj.type === 'GENERIC') {
          const stepNum = typeof obj.step_index === 'number' ? obj.step_index : idx;
          if (c.includes('Task Description: Cron: 15 9,13,17,21 * * *')) {
            lastLoop1Step = stepNum;
          }
          if (c.includes('Task Description: Cron: 0 20 1,6,11,16,21,26 * *')) {
            lastLoop2Step = stepNum;
          }
        }
      } catch {}
    }
  }

  if (!isUserConversation) {
    process.stdout.write(JSON.stringify({ decision: 'stop' }) + '\n');
    return;
  }

  const bothDaemonCronsActive = lastLoop1Step > lastRestartStep && lastLoop2Step > lastRestartStep;

  if (!bothDaemonCronsActive) {
    process.stdout.write(
      JSON.stringify({
        decision: 'continue',
        reason:
          '[AUTO-RESUME STOP GUARD v4.1.2] Se detectó que uno o ambos CRONs Daemon no han sido (re)registrados tras el inicio de sesión o reinicio de servidor. Antes de cerrar el turno, ejecuta manage_task(Action: "list") y programa con schedule los 2 CRONs Daemon oficiales: Loop 1 ("15 9,13,17,21 * * *", IsDaemon: true) y Loop 2 ("0 20 1,6,11,16,21,26 * *", IsDaemon: true).'
      }) + '\n'
    );
    return;
  }

  process.stdout.write(JSON.stringify({ decision: 'stop' }) + '\n');
}

main();
