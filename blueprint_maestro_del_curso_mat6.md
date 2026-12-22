# BLUEPRINT MAESTRO — Curso Interactivo de Matemática 6.° Primaria (CNEB / CONAMAT)

> **Propósito de este documento:** Servir como **memoria externa completa y contrato técnico** del proyecto `mat6_curso_v1`. Al abrir un chat limpio con una IA para crear un nuevo módulo o `verificacion.html`, pega este archivo (o las secciones 1–6 más el objeto del módulo en `curso-mapa.js`) para mantener 100 % de coherencia visual, técnica y pedagógica sin necesidad de reenviar los HTML ya creados.

---

## 1. Perfil del Estudiante y Evidencia Diagnóstica Real (`m00`)

* **Contexto:** Estudiante destacado que pasa de 5.° a 6.° de primaria en colegio estatal de buen prestigio (Perú). Currículo base: **CNEB (4 competencias)** con techo progresivo hacia concursos escolares tipo **CONAMAT**.
* **Sesión diagnóstica (`m00`, 18/12/2026, 2:00 p. m. – 6:02 p. m.):**
  * Resultado global: **14/16 (88 %)**.
  * Incidencia operativa: La página se recargó cerca del ítem 15; el estudiante tuvo que reingresar `C1`–`F3` desde sus apuntes (`306 s` = `9.6 %` del tiempo registrado) y completó el tramo final `D3`–`D4` en `2867.2 s` (`47 min 47 s`).
  * **Lectura pedagógica real:** Excelente perseverancia; **riesgo de fatiga** en sesiones largas (todos los módulos futuros deben diseñarse para **15–25 min efectivos**).
* **Distribución por eje (Diagnóstico `m00`):**
  * **Cantidad (3/4 · 75 %):** Error real `asume_porcentajes_se_anulan` (`C4`, marcó `S/ 150` tras `385.5 s` con pista). Requirió pista en `C1` (`85.8 s`). `C2` (`4.3 s`) y `C3` (`4.8 s`) fueron reingresados rápidamente: **requieren validación inédita sin pista**.
  * **Regularidad y cambio (4/4 · 100 %):** Eje más fuerte (`R1` 68.9 s, `R2` 12.6 s, `R3` 18.4 s sin pista). Solo `R4` (proporcionalidad inversa) tomó `357.5 s` con pista.
  * **Forma y espacio (3/4 · 75 %):** Error real `omite_reflexion` (`F3`, marcó `(−2; −1)` en `9.9 s`, omitió reflexión en eje Y). `F2` sólido sin pista (`34.7 s`). `F1` usó pista (`47.8 s`). `F4` (volumen fraccionado en litros) tomó `792.2 s` con pista.
  * **Datos e incertidumbre (4/4 · 100 %):** `D1` (`13.8 s`) y `D2` (`5.0 s`) reingresados. `D3` (`652 s` con pista) y `D4` (`680 s` con pista) muestran alta fricción temporal.

### Estrategia pedagógica global
1. **Validación rápida antes de construir los 9 módulos:** Ejecutar **Opción A (`verificacion.html`)** otro día descansado: **8 preguntas inéditas, cero pistas, respuesta escrita (`MAT6.parseFraction`)**, autoguardado pregunta por pregunta y ~20 min máximo.
2. **Aceleración selectiva:** En `m04` (sucesiones/balanzas) y áreas compuestas (`m06`) omitir teoría obvia y pasar rápido a modelado y retos tipo CONAMAT.
3. **Prioridad crítica:** Atacar `asume_porcentajes_se_anulan` (`m03`), `omite_reflexion` + fluidez en volumen fraccionado (`m07`) y autonomía sin pistas en `m05` (`R4`) y `m09` (`D3`/`D4`).
4. **Regla anti-fatiga:** Máximo 3 ideas en teoría, ejercicios con números limpios, y **progreso por bloques cortos**.

---

## 2. Especificación de `verificacion.html` (Siguiente paso — Opción A)

* **Objetivo:** Actuar como "interruptor de nivel" para decidir qué módulos inician en **Nivel 1 (Base)** y cuáles saltan directo a **Nivel 2/3 (Aplicación/Reto)**.
* **Reglas estrictas:**
  * Exactamente **8 ítems inéditos**, **0 pistas**, **respuesta libre** (números, decimales o fracciones validadas con `MAT6.parseFraction`).
  * **Autoguardado obligatorio** en `mat6_curso_v1` bajo `state.verifDraft` (recuperar/descartar tras recarga).
  * **Exclusiones:** NO re-evaluar `R1–R3`, `F2` (sólidos) ni `C4`, `F3` (brechas confirmadas que van directo a aprendizaje).
* **Matriz exacta de los 8 ítems:**
  1. `V1` (`cantidad`, ref. `C1`): Jerarquía de operaciones combinadas (incluyendo paréntesis/potencia o división).
  2. `V2` (`cantidad`, ref. `C2`): Problema inédito de MCM o MCD (encuentro o reparto exacto).
  3. `V3` (`cantidad`, ref. `C3`): Fracción del total vs. resto (respuesta entera o fracción irreductible).
  4. `V4` (`regularidad`, ref. `R4`): Proporcionalidad inversa (obreros/días, velocidad/tiempo o grifos).
  5. `V5` (`forma`, ref. `F1`): Ángulos en triángulos isósceles o propiedad de ángulo exterior.
  6. `V6` (`forma`, ref. `F4`): Volumen de prisma rectangular fraccionado y conversión `cm³ → L`.
  7. `V7` (`datos`, ref. `D1`/`D2`): Lectura porcentual de gráfico SVG nuevo + media/mediana.
  8. `V8` (`datos`, ref. `D3`/`D4`): Conteo con restricción o probabilidad irreductible.
* **Salida:** Guardar en `state.verification`, mostrar matriz por módulo (`Saltar a Reto` vs `Iniciar en Base`), y botón **Copiar/Descargar JSON**.

---

## 3. Arquitectura de Archivos (Plana — GitHub Pages)

Todos los archivos residen en la **raíz del repositorio**, sin subcarpetas y sin rutas que inicien con `/`:

```text
/ (raíz del repo)
├── index.html                        # Tablero general, KPIs, filtro por competencia y enlaces
├── core.css                          # Sistema de diseño claro/oscuro, responsive, fracciones (.frac)
├── core.js                           # Motor compartido window.MAT6 (localStorage, shell, math helpers)
├── curso-mapa.js                     # Manifiesto window.CURSO_MAPA (sin fetch(), apto para GitHub Pages)
├── diagnostico.html                  # Módulo 0 (con autoguardado diagDraft y fix de fracciones)
├── verificacion.html                 # [POR CREAR - Opción A] Micro-test de 8 ítems sin pistas
├── m01-operaciones-divisibilidad.html# [POR CREAR] Cantidad · Jerarquía, divisibilidad, MCM/MCD
├── m02-fracciones.html               # [POR CREAR] Cantidad · Fracciones y modelado del total/resto
├── m03-porcentajes-decimales.html    # [POR CREAR] Cantidad · Decimales y porcentajes sucesivos
├── m04-patrones-equivalencias.html   # [POR CREAR] Regularidad · Sucesiones y balanzas (acelerado)
├── m05-ecuaciones-proporcionalidad.html # [POR CREAR] Regularidad · Ecuaciones y prop. inversa
├── m06-angulos-areas.html            # [POR CREAR] Forma · Triángulos y áreas compuestas
├── m07-plano-volumen.html            # [POR CREAR] Forma · Doble transformación y volumen en litros
├── m08-tablas-tendencia.html         # [POR CREAR] Datos · Gráficos porcentuales y tendencia central
├── m09-conteo-probabilidad.html      # [POR CREAR] Datos · Conteo con restricciones y probabilidad
└── BLUEPRINT_MAT6.md                 # Este documento maestro
```

---

## 4. Restricciones Técnicas No Negociables

1. **Cero dependencias externas:** HTML5 + CSS3 + Vanilla JS. Prohibido CDN, Google Fonts, MathJax, KaTeX, Chart.js, imágenes raster/base64.
2. **Fuentes nativas:** `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` y monoespaciada nativa.
3. **Sin `fetch()` local:** Los datos globales se cargan con `<script src="curso-mapa.js">`.
4. **Sin `setInterval` activo:** Todo tiempo se mide por diferencia de `Date.now()` (`activeMs + (Date.now() - segStart)`), pausando en `visibilitychange` (`document.hidden`) y `pagehide`.
5. **Autoguardado obligatorio:** Cualquier test o práctica de múltiples ítems debe guardar su borrador en `mat6_curso_v1` en cada interacción y ofrecer `Reanudar` / `Descartar` al recargar.
6. **Serialización de fracciones:** Antes de quitar HTML en cualquier `stripHtml()`, convertir:
   `.replace(/<span class="num">([\s\S]*?)<\/span>\s*<span class="den">([\s\S]*?)<\/span>/g, '$1/$2')`.
7. **Estética limpia:** Prohibido usar emojis decorativos. Solo tipografía clara, alto contraste e íconos SVG vectoriales funcionales.
8. **Responsividad real en 3 rangos:**
   * `< 640px` (móvil): 1 columna, áreas táctiles `>= 44×44px`, sin scroll horizontal en `body`.
   * `640px – 1179px` (tablet 10"): 2 columnas en laboratorios/informes, sliders `.range` de 44px de alto, `inputmode="decimal"` / `"text"`.
   * `>= 1180px` (laptop): contenedor `max-width: 1120px` centrado.
   * Usar `100dvh`, `viewport-fit=cover`, `clamp()`, `prefers-reduced-motion`, y SVG siempre con `viewBox`, `width="100%"`, `height="auto"`.

---

## 5. Contrato Técnico: `core.css` y `window.MAT6` (`core.js`)

### Clases CSS disponibles (`core.css`)
* **Layout:** `.container`, `.stack`, `.row`, `.row-between`, `.stat-grid` (2/4 col), `.grid-2` (1/2 col), `.card-grid` (1/2/3 col), `.no-print`, `.sr-only`.
* **Superficies:** `.card`, `.card-head`, `.card-title`, `.card-meta`, `.hero`, `.section-title`, `.muted`, `.small`, `.divider`, `.stat`, `.kpi-val`, `.kpi-lbl`, `.mod-card`, `.mod-card-foot`, `.is-locked`.
* **Acciones:** `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-danger`, `.btn-sm`, `.icon-btn`, `.back-link`.
* **Navegación interna:** `.chip-row` > `.chip[aria-pressed="true"]`; `.tabs` > `.tab[aria-selected="true"]`.
* **Feedback:** `.badge` + `.badge-ok | .badge-info | .badge-warn | .badge-err | .badge-muted`; `.progress > i`; `.callout` + `.callout-info | .callout-ok | .callout-warn | .callout-err`; `.toast`.
* **Controles y evaluación:** `.field`, `.input` (16px, evita zoom iOS), `.range`, `.opt-list` > `.opt-btn` (`.is-selected`, `.is-correct`, `.is-wrong`), `.step-box`.
* **Matemática y SVG:** `.math-scroll`, `.frac > .num + .den`, `.mixed`, `.sqrt > .sqrt-rad + .sqrt-body`, `.svg-box`.
* **Variables CSS clave:** `--bg`, `--surface`, `--surface-alt`, `--text`, `--muted`, `--border`, `--accent`, `--accent-soft`, `--ok`, `--ok-soft`, `--warn`, `--warn-soft`, `--err`, `--err-soft`.

### API pública `window.MAT6` (`core.js`)
Clave `localStorage`: **`mat6_curso_v1`** (`version: 1`). Evento global: **`mat6:statechange`**.

| Método | Descripción / Retorno |
| :--- | :--- |
| `getState()` | Copia profunda de `{ version, theme, updatedAt, modules, diagnostic, diagDraft?, verification?, verifDraft? }`. |
| `saveState(fn)` | Recibe `(state) => nextState` o un objeto parcial; persiste, aplica tema y dispara `mat6:statechange`. |
| `mountShell({ id, title, subtitle, backTo })` | Inyecta barra superior sticky, botón volver y menú Ajustes (modo oscuro, exportar/importar JSON, reiniciar). |
| `setModuleStatus(id, status, metrics)` | `status`: `'disponible' | 'en_curso' | 'completado'`. Actualiza `bestScore`, `lastScore`, `total`, `attempts`, `lastAt`. |
| `saveDiagnostic(report)` / `getDiagnostic()` | Guarda/lee `state.diagnostic` y marca `m00` como completado. |
| `frac(num, den)` | Devuelve HTML `<span class="frac">` seguro. |
| `gcd(a, b)` | Máximo común divisor no negativo. |
| `parseFraction(str, expected?)` | Valida enteros, decimales (`.` o `,`), `a/b` y mixtos `w a/b`. Devuelve `{ valid, kind, raw, num, den, sNum, sDen, value, isReduced, isEquivalent, isExactReduced }`. |
| `exportProgress()` / `importProgress(file)` / `resetProgress()` | Sincronización manual JSON entre laptop, tablet y móvil. |
| `elapsedSec(startMs)` / `esc(val)` / `toast(msg)` | Utilidades de tiempo, escape HTML y aviso temporal. |

---

## 6. Plantilla Base para Nuevos Módulos (`mXX-tema.html`)

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Módulo X · Título · Matemática 6.°</title>
  <script>try{var t=JSON.parse(localStorage.getItem('mat6_curso_v1')||'{}').theme;if(t==='dark')document.documentElement.dataset.theme='dark';}catch(e){}</script>
  <link rel="stylesheet" href="core.css">
</head>
<body>
  <main class="container stack" id="app"></main>
  <script src="core.js"></script>
  <script src="curso-mapa.js"></script>
  <script>
    MAT6.mountShell({ id: 'm01', title: 'Módulo 1 · Título', subtitle: 'Competencia CNEB', backTo: 'index.html' });
  </script>
</body>
</html>
```

Cada módulo `m01`–`m09` debe incluir **4 pestañas internas** (`.tabs`):
1. **Concepto exprés:** máximo 3 ideas clave, analogía breve y regla visual compacta.
2. **Laboratorio gráfico interactivo:** SVG manipulable (`viewBox`) actualizando solo atributos puntuales del DOM.
3. **Resolución paso a paso:** 2 ejemplos guiados (uno estándar y uno de modelado/reto) con micro-decisiones intermedias.
4. **Práctica graduada (3 niveles):** Nivel 1 (Base/Calentamiento), Nivel 2 (Aplicación verbal), Nivel 3 (Reto CONAMAT), con generador paramétrico, `MAT6.parseFraction`, autoguardado y llamada final a `MAT6.setModuleStatus(id, 'completado', { score, total })`.

---

## 7. Prompt Reutilizable para el Siguiente Chat

Cuando quieras crear `verificacion.html` o cualquier módulo nuevo en una conversación limpia, pega este archivo `BLUEPRINT_MAT6.md` junto con:

```text
Siguiendo estrictamente el documento BLUEPRINT_MAT6.md:
Genera únicamente el archivo completo `[verificacion.html / mXX-tema.html]`.
- Cero dependencias externas, cero fetch(), cero setInterval, cero emojis decorativos.
- Responsivo para móvil (<640px), tablet 10" (640-1179px) y laptop (>=1180px).
- Autoguardado obligatorio en localStorage (`mat6_curso_v1`) con recuperación tras recarga.
- Al finalizar, indícame la línea exacta que debo activar en `curso-mapa.js`.
```