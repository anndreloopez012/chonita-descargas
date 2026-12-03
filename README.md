<div align="center">

<a href="https://anndreloopez012.github.io/chonita-descargas/"><img src="assets/og.png" alt="Chonita: tu agente vive en el notch" width="720"></a>

# Chonita

**Tu agente de escritorio vive en el notch.**
Le hablas o le escribes y resuelve tu correo, tu agenda, tus apps y tus archivos,
con los planes de Claude, ChatGPT o Google que ya pagas. Sin llaves de API.
Para Mac, Windows y Linux.

[**Página de Chonita**](https://anndreloopez012.github.io/chonita-descargas/) ·
[**Descargar la última versión**](https://github.com/anndreloopez012/chonita-descargas/releases/latest) ·
[Todas las versiones](https://github.com/anndreloopez012/chonita-descargas/releases)

</div>

---

## Descargar

Entra a **[la última versión](https://github.com/anndreloopez012/chonita-descargas/releases/latest)** y baja el archivo de tu equipo:

| Tu equipo | Archivo | Requisitos |
|---|---|---|
| Mac con chip de Apple (M1 en adelante) | `Chonita-<versión>-arm64.dmg` | macOS 13 o más nuevo |
| Mac con Intel | `Chonita-<versión>-x64.dmg` | macOS 13 o más nuevo |
| Windows | `Chonita-<versión>-x64.exe` | Windows 10 u 11, 64 bits |
| Linux x64 (Debian, Ubuntu) | `Chonita-<versión>-amd64.deb` | Debian o Ubuntu x64 |
| Linux x64 (cualquier distribución) | `Chonita-<versión>-x86_64.AppImage` | Linux x64 |
| Linux ARM (Debian, Ubuntu) | `Chonita-<versión>-arm64.deb` | Debian o Ubuntu arm64 |
| Linux ARM (cualquier distribución) | `Chonita-<versión>-arm64.AppImage` | Linux arm64 |

> **¿Qué chip tiene mi Mac?** Menú Apple → Acerca de esta Mac. Si dice «Chip Apple M…», es chip de Apple; si dice «Procesador Intel», es Intel.

## Instalar

Los instaladores todavía no llevan la firma de Apple ni la de Microsoft: la primera vez, macOS y Windows avisan que no pueden verificarla. La app es la misma; solo hay que permitirla una vez.

<table>
<tr>
<th width="50%">En Mac</th>
<th width="50%">En Windows</th>
</tr>
<tr>
<td valign="top">

1. Abre el `.dmg` y arrastra Chonita a **Aplicaciones**.
2. En Aplicaciones, clic derecho sobre Chonita → **Abrir**, y confirma.
3. Si macOS no te deja: **Configuración del Sistema → Privacidad y seguridad**. Abajo aparece Chonita: pulsa **Abrir igualmente**.
4. Chonita te guía para dar los permisos y conectar tus IA.

</td>
<td valign="top">

1. Abre el `.exe`.
2. Si aparece «Windows protegió tu PC», pulsa **Más información → Ejecutar de todas formas**.
3. Elige la carpeta y termina. Chonita queda en el menú Inicio.
4. Ábrela y conecta tus IA desde **Ajustes**.

</td>
</tr>
</table>

**En Linux:** con el `.deb`, en la carpeta de descarga ejecuta `sudo apt install ./Chonita-<versión>-amd64.deb` (o el `arm64`). Con el AppImage, dale permiso de ejecución desde sus propiedades (o `chmod +x`) y ábrelo; si no abre, instala FUSE 2 (`libfuse2` en Debian 12, `libfuse2t64` en Ubuntu 24.04).

**Al primer arranque** Chonita ofrece instalar, con un solo sí, el dictado, un modelo que responde en tu equipo y la voz natural (unos 6 GB en Mac con chip de Apple). Ves cada pieza con su tamaño y licencia, puedes elegir o dejarlo para después.

## Qué hace

| | |
|---|---|
| **Siempre a mano** | Pasa el mouse por el notch o pulsa <kbd>Alt</kbd> <kbd>Shift</kbd> <kbd>Espacio</kbd>. En Windows y Linux vive en una píldora arriba al centro, y en cualquier sistema puede flotar como avatar. |
| **Seis personajes** | Chonita, Orbit, Alki, Kivo, Kivi o Nimbo+ (colaboraciones con Campuslands, ALCORE, KINVO, KINVO Express y Softplus), personalizables. |
| **Voz inmediata** | Acción directa, respuesta local con un modelo en tu equipo, y la IA grande solo cuando hace falta. Se deja interrumpir. |
| **En tu teléfono** | Decisiones y permisos, chats de las tres IA, voz, control del equipo, tu agenda y avisos. Se vincula con un QR. |
| **Tus tres IA** | Claude (con Claude Code), ChatGPT (con Codex) y Google (con Antigravity). Si una se queda sin cupo, sigue la otra. «Pregunta a las tres» para comparar. |
| **Al instante y sin gastar plan** | La hora, tu agenda de hoy, abrir o cerrar apps, volumen, modo oscuro, música, temporizadores y pomodoro. |
| **Controla tu equipo** | Apps, archivos, comandos, botones y menús de cualquier app, ventanas lado a lado y la página del navegador. |
| **Correo y reuniones** | Todas tus cuentas sin pedir contraseñas; resume y responde. En reuniones: resumen, nota, tareas y correo a los asistentes. |
| **Calendario, recordatorios y notas** | Tu agenda, recordatorios que llegan a tu iPhone, Apple Notes, Obsidian y Notas rápidas de Windows. |
| **Voz** | Manos libres con «Chonita…». Te entiende en tu equipo y el audio no se guarda. |
| **Dentro de tus apps** | Word, Excel, PowerPoint, VS Code, terminales, Git, Docker, WhatsApp y más: «esto» es lo que tienes abierto. |

## Tu equipo, tus reglas

- **Lo delicado se confirma:** enviar, borrar, sobrescribir, hacer push o correr comandos que modifican.
- **Tu voz se queda contigo:** se procesa en tu equipo; el audio del dictado no se guarda ni se envía, y el de una reunión queda en tu equipo hasta que decidas si lo conservas.
- **Nunca escribe contraseñas**, ni las pide.
- **Páginas web con permiso:** antes de que una IA abra una página, Chonita te muestra la dirección y pregunta.
- **Lo tuyo se queda en tu equipo:** ajustes e historial viven ahí; solo sale lo que tú le mandas a tus IA.

## Preguntas

<details>
<summary><b>¿Cuesta algo?</b></summary>

Descargarla y usar la versión gratis no cuesta nada y no vence. Chonita Pro costará 5 USD, un solo pago y sin suscripción, cuando abra la venta; hoy, en la versión 3.1, todo se puede usar sin costo. Lo que Chonita le pide a una IA se descuenta de tu plan de Claude, ChatGPT o Google, como si lo usaras directo. Detalles en [Precios](https://anndreloopez012.github.io/chonita-descargas/#precios).
</details>

<details>
<summary><b>¿Qué necesito?</b></summary>

Un Mac con macOS 13 o más nuevo, una PC con Windows 10 u 11 de 64 bits, o Linux x64 o ARM, y al menos una cuenta de Claude, ChatGPT o Google con su plan. Chonita instala el programa oficial de cada una y te ayuda a conectarlo desde Ajustes.
</details>

<details>
<summary><b>¿Se actualiza sola?</b></summary>

Te avisa. Desde la versión 1.0.4 revisa este repositorio al abrirse y cada 6 horas, y te muestra un botón para descargar la versión nueva. No instala nada sin que lo decidas.
</details>

<details>
<summary><b>¿Funciona igual en Windows y Linux?</b></summary>

Casi todo. En lugar del notch vive en una píldora arriba al centro o como avatar flotante, y el correo va por Outlook en Windows y por Thunderbird en Linux. Lo propio de macOS, como Apple Notes o los Atajos, no está.
</details>

## Legal

[Términos de uso](https://anndreloopez012.github.io/chonita-descargas/terminos/) ·
[Venta y licencia Pro](https://anndreloopez012.github.io/chonita-descargas/licencia-pro/) ·
[Reembolsos](https://anndreloopez012.github.io/chonita-descargas/licencia-pro/#reembolsos) ·
[Privacidad](https://anndreloopez012.github.io/chonita-descargas/privacidad/) ·
[Cookies](https://anndreloopez012.github.io/chonita-descargas/cookies/) ·
[Licencias de terceros y marcas](https://anndreloopez012.github.io/chonita-descargas/terceros/) ·
[Contacto y soporte](https://anndreloopez012.github.io/chonita-descargas/contacto/)

Claude, ChatGPT, Codex, Google, Gemini, Antigravity, Obsidian, Apple, Windows, Linux y las demás marcas mencionadas son de sus respectivos dueños. Chonita es un proyecto independiente y no está afiliado a ellos.

## Sobre este repositorio

Aquí viven los **instaladores** de cada versión (en [Releases](https://github.com/anndreloopez012/chonita-descargas/releases)) y la **[página de Chonita](https://anndreloopez012.github.io/chonita-descargas/)** (`index.html`, las páginas legales en sus carpetas y `assets/`, publicada con GitHub Pages). El código de la app está en un repositorio privado.

<div align="center">
<br>
<sub>Hecha con cariño por Andre Lopez.</sub>
</div>

## Datos del vendedor en las páginas legales

Los datos del vendedor (nombre legal, dirección, NIT, correos, ley aplicable, procesador de pagos, impuestos y demás) son variables en `datos-legales.json`. Para cambiarlos, edita el `valor` y corre:

```bash
python3 scripts/datos_legales.py
```

Un valor `null` se muestra resaltado como `[[DATO: ...]]` hasta que se llene. `python3 scripts/datos_legales.py --revisar` termina con error si queda alguno; úsalo antes de abrir la venta.
