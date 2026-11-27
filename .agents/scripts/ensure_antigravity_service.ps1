# Watchdog de Resiliencia v4.1.0 para Antigravity + Reanudación Automática de Servicio y CRONs
# Se ejecuta automáticamente:
#   1) Al iniciar Windows / iniciar sesión (HKCU\...\Run + Carpeta Startup + Tarea ONLOGON con -ForceAtBoot)
#   2) Cada 15 minutos en horario operativo diurno (Tarea Programada SalonesSanPedro-Antigravity-Watchdog)
# Incluye reintento elástico de hasta 90s cuando un actualizador de Antigravity reemplaza temporalmente Antigravity.exe.

param(
  [switch]$ForceAtBoot
)

$ErrorActionPreference = "SilentlyContinue"
$WorkspacePath = "c:\Users\info\Documents\Desarrollo\SKILLS\Salones Classic"
$LogFile = Join-Path $WorkspacePath ".agents\state\watchdog_recovery.log"

function Write-WatchdogLog($Message) {
  $Timestamp = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
  $Line = "[$Timestamp] $Message"
  Add-Content -Path $LogFile -Value $Line -Encoding UTF8
}

function Resolve-AntigravityBinary {
  $Candidates = @(
    "$env:LOCALAPPDATA\Programs\Antigravity\Antigravity.exe",
    "C:\Users\info\AppData\Local\Programs\Antigravity\Antigravity.exe",
    "$env:ProgramFiles\Antigravity\Antigravity.exe",
    "$env:LOCALAPPDATA\Antigravity\Antigravity.exe"
  )
  foreach ($Path in $Candidates) {
    if (Test-Path $Path) { return $Path }
  }
  return $null
}

# Si es chequeo periódico (no arranque inicial de sistema), respetar ventana operativa diurna 08:45 - 21:45 CDMX
if (-not $ForceAtBoot) {
  $Now = Get-Date
  $MinutesOfDay = ($Now.Hour * 60) + $Now.Minute
  if ($MinutesOfDay -lt 525 -or $MinutesOfDay -gt 1305) {
    exit 0
  }
}

$Running = Get-Process -Name "Antigravity" -ErrorAction SilentlyContinue
if ($Running) {
  exit 0
}

# Reintento elástico (hasta 6 intentos x 15s = 90s) por si el actualizador del IDE está reemplazando Antigravity.exe
for ($Attempt = 1; $Attempt -le 6; $Attempt++) {
  $InstallerProc = Get-Process | Where-Object { $_.ProcessName -match "AntigravitySetup|Update|squirrel" }
  $ExePath = Resolve-AntigravityBinary

  if (-not $InstallerProc -and $ExePath) {
    Write-WatchdogLog "Antigravity.exe inactivo tras reinicio de sistema o actualización (intento $Attempt/6). Iniciando automáticamente sobre $WorkspacePath..."
    Start-Process -FilePath $ExePath -ArgumentList "`"$WorkspacePath`"" -WorkingDirectory $WorkspacePath
    Start-Sleep -Seconds 5
    $VerifyProc = Get-Process -Name "Antigravity" -ErrorAction SilentlyContinue
    if ($VerifyProc) {
      Write-WatchdogLog "ÉXITO: Antigravity iniciado (PID $($VerifyProc[0].Id)) y Hooks/Sidecars de reanudación de CRONs activos."
      exit 0
    }
  }

  Write-WatchdogLog "Esperando finalización de instalador o extracción de binario (intento $Attempt/6)..."
  Start-Sleep -Seconds 15
  $RunningNow = Get-Process -Name "Antigravity" -ErrorAction SilentlyContinue
  if ($RunningNow) {
    Write-WatchdogLog "Antigravity ya fue iniciado por el propio actualizador (PID $($RunningNow[0].Id))."
    exit 0
  }
}

Write-WatchdogLog "ADVERTENCIA: No fue posible iniciar Antigravity tras 6 intentos; el próximo pulso de la Tarea Programada volverá a intentarlo."
