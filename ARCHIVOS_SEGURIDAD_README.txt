═══════════════════════════════════════════════════════════════════════
  📦 ARCHIVOS DEL SISTEMA DE SEGURIDAD
═══════════════════════════════════════════════════════════════════════

Se han agregado archivos para proteger tus credenciales sensibles:

┌─────────────────────────────────────────────────────────────────────┐
│ 📚 DOCUMENTACIÓN                                                    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│ 📄 GUIA_RAPIDA_SEGURIDAD.txt                                        │
│    └─> Guía rápida de 5 minutos para encriptar credenciales        │
│    └─> Lee este primero si quieres usar encriptación               │
│                                                                     │
│ 📄 SEGURIDAD_CREDENCIALES.md                                        │
│    └─> Guía completa y detallada con ejemplos                      │
│    └─> Explica cómo funciona el sistema de encriptación            │
│    └─> Incluye troubleshooting y mejores prácticas                 │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ 🛠️ SCRIPTS DE ENCRIPTACIÓN (Ejecutar en tu computadora)            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│ 🔐 encriptar-credenciales.js                                        │
│    └─> Script interactivo para encriptar TODAS las credenciales    │
│    └─> Ejecuta: node encriptar-credenciales.js                     │
│    └─> Genera: .env.encrypted y .master-password.txt               │
│    └─> Úsalo la primera vez o para re-encriptar todo               │
│                                                                     │
│ 🔐 encriptar-valor-rapido.js                                        │
│    └─> Encripta UN solo valor rápidamente                          │
│    └─> Ejecuta: node encriptar-valor-rapido.js                     │
│    └─> Útil para agregar/cambiar una credencial específica         │
│                                                                     │
│ 🔓 desencriptar-valor.js                                            │
│    └─> Desencripta un valor para verificar                         │
│    └─> Ejecuta: node desencriptar-valor.js                         │
│    └─> Útil para confirmar que encriptaste correctamente           │
│                                                                     │
│ 🔑 generar-secret.js                                                │
│    └─> Genera claves SECRET seguras                                │
│    └─> Ejecuta: node generar-secret.js                             │
│    └─> Úsalo antes de encriptar tus credenciales                   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ ⚙️ ARCHIVOS DEL SISTEMA (No modificar)                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│ 📦 src/lib/crypto-helper.js                                         │
│    └─> Módulo de encriptación/desencriptación                      │
│    └─> Usa AES-256-CBC (nivel bancario)                            │
│    └─> Lo usa src/config.js automáticamente                        │
│                                                                     │
│ 📦 src/config.js                                                    │
│    └─> Actualizado para desencriptar automáticamente               │
│    └─> Detecta si las credenciales están encriptadas               │
│    └─> Funciona con y sin encriptación                             │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ 🔒 ARCHIVOS GENERADOS (Git ignore automático)                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│ 🔐 .env.encrypted                                                   │
│    └─> Generado por: encriptar-credenciales.js                     │
│    └─> Contiene: Credenciales encriptadas                          │
│    └─> Acción: Sube este al servidor (renómbralo a .env)           │
│    └─> Ya está en .gitignore                                       │
│                                                                     │
│ 🔑 .master-password.txt                                             │
│    └─> Generado por: encriptar-credenciales.js                     │
│    └─> Contiene: Tu contraseña maestra                             │
│    └─> Acción: Guárdala en lugar SEGURO y elimina este archivo     │
│    └─> ⚠️ NUNCA subas este archivo al servidor                     │
│    └─> Ya está en .gitignore                                       │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

🎯 ¿CÓMO USAR?

OPCIÓN 1: CON ENCRIPTACIÓN (Recomendado para producción)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Lee: GUIA_RAPIDA_SEGURIDAD.txt
2. Ejecuta: node encriptar-credenciales.js
3. Guarda la MASTER_PASSWORD
4. Sube .env.encrypted al servidor (renómbralo a .env)
5. Configura MASTER_PASSWORD en cPanel > Environment variables
6. ¡Listo!

OPCIÓN 2: SIN ENCRIPTACIÓN (Más simple, menos seguro)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Copia env.example a .env
2. Edita .env con tus credenciales en texto plano
3. Sube .env al servidor
4. ¡Listo!

═══════════════════════════════════════════════════════════════════════

📊 COMPARACIÓN

┌────────────────────┬──────────────────┬──────────────────────────┐
│                    │ SIN ENCRIPTACIÓN │ CON ENCRIPTACIÓN         │
├────────────────────┼──────────────────┼──────────────────────────┤
│ Seguridad          │ ⚠️ Baja          │ ✅ Alta (AES-256)        │
│ Complejidad        │ ✅ Simple        │ ⚠️ Media                 │
│ Configuración      │ 2 minutos        │ 5 minutos                │
│ Si alguien ve .env │ 🔴 Ve todo       │ 🟢 Solo datos cifrados   │
│ Recomendado para   │ Desarrollo local │ Producción               │
└────────────────────┴──────────────────┴──────────────────────────┘

═══════════════════════════════════════════════════════════════════════

⚡ INICIO RÁPIDO

¿Quieres encriptación?
  └─> node encriptar-credenciales.js

¿Sin encriptación?
  └─> Copia env.example a .env

═══════════════════════════════════════════════════════════════════════

🔗 ARCHIVOS RELACIONADOS

Para despliegue en cPanel:
  → LEEME_PRIMERO.txt
  → INICIO_RAPIDO_CPANEL.txt
  → INSTRUCCIONES_CPANEL.md
  → CHECKLIST_DESPLIEGUE.md

Para seguridad:
  → GUIA_RAPIDA_SEGURIDAD.txt (empieza aquí)
  → SEGURIDAD_CREDENCIALES.md (guía completa)

═══════════════════════════════════════════════════════════════════════



