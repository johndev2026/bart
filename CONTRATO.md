# CONTRATO.md — Arquitectura Multipágina Mat6 (CNEB / CONAMAT)

Todos los archivos viven planos en la raíz del repositorio (sin subcarpetas, sin rutas con `/` inicial). Sin CDN, sin fuentes externas, sin `fetch()`, sin `setInterval`, sin emojis decorativos.

## 1. Plantilla mínima de un módulo (`mXX-tema.html`)
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Módulo X · Título</title>
  <script>try{var t=JSON.parse(localStorage.getItem('mat6_curso_v1')||'{}').theme;if(t==='dark')document.documentElement.dataset.theme='dark';}catch(e){}</script>
  <link rel="stylesheet" href="core.css">
</head>
<body>
  <main class="container stack">
    <!-- Contenido del módulo -->
  </main>
  <script src="core.js"></script>
  <script src="curso-mapa.js"></script> <!-- opcional si enlazas al siguiente -->
  <script>
    MAT6.mountShell({ id: 'm01', title: 'Título corto', subtitle: 'Eje CNEB · Nivel', backTo: 'index.html' });
  </script>
</body>
</html>