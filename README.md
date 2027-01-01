# Payment QA Automation

### Automatización de pruebas funcionales con Playwright + TypeScript

Proyecto personal enfocado en la automatización de escenarios
de pago, aplicando conocimientos de QA funcional y adquirencia.

[![Pruebas automatizadas con Playwright](https://github.com/Heilynmiya/payment-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/Heilynmiya/payment-qa-automation/actions/workflows/playwright.yml)

---

### Accesos rápidos

**[Probar simulador de pagos](https://heilynmiya.github.io/payment-qa-automation/)**

**[Ver ejecuciones en GitHub Actions](https://github.com/Heilynmiya/payment-qa-automation/actions/workflows/playwright.yml)**

---
## Descripción

Payment QA Automation es un proyecto personal desarrollado como parte
de mi transición de QA Manual hacia QA Automation.

El proyecto consiste en un simulador de pagos que utilizo como entorno
de práctica para diseñar y automatizar pruebas funcionales,
aplicando mi experiencia en adquirencia y medios de pago.

A través de Playwright y TypeScript, automatizo diferentes escenarios
de prueba, verifico los resultados esperados y genero evidencias
de ejecución.

---

## Tecnologías utilizadas

| Tecnología | Aplicación en el proyecto |
|---|---|
| HTML | Estructura del simulador de pagos. |
| CSS | Diseño de la interfaz. |
| JavaScript | Lógica y validaciones de las transacciones simuladas. |
| TypeScript | Desarrollo de los casos de prueba automatizados. |
| Playwright | Ejecución y validación de pruebas funcionales. |
| Node.js | Entorno de ejecución y gestión de dependencias. |
| GitHub Codespaces | Entorno de desarrollo. |
| GitHub Actions | Ejecución automática de las pruebas mediante integración continua (CI). |
| GitHub Pages | Publicación del simulador web. |

---

## Funcionalidades del simulador

El simulador permite realizar operaciones de pago ficticias y
validar diferentes comportamientos de la aplicación.

**Funcionalidades implementadas:**

- Ingreso de montos para simular transacciones.
- Selección de tarjetas Visa, Mastercard y Amex.
- Simulación de pagos aprobados y rechazados.
- Validación de montos iguales o menores a cero.
- Validación de campos obligatorios.
- Validación del límite máximo permitido de $50.000.
- Visualización de resultados y mensajes de error.

> **Nota:** Este proyecto utiliza datos y reglas ficticias con fines
> de aprendizaje. No procesa pagos reales ni se conecta con
> sistemas financieros.

---
## Casos de prueba automatizados

La suite está compuesta por siete escenarios funcionales,
desarrollados con Playwright y TypeScript.

Incluye pruebas positivas, negativas y análisis de valores límite.

| ID | Escenario | Datos de prueba | Resultado esperado |
|---|---|---|---|
| CP-001 | Pago aprobado | $15.000 - Visa | APROBADA |
| CP-002 | Pago rechazado | $75.000 - Mastercard | RECHAZADA |
| CP-003 | Validación de monto cero | $0 - Amex | ERROR |
| CP-004 | Validación de monto vacío | Sin monto - Visa | ERROR |
| CP-005 | Tarjeta no seleccionada | $15.000 - Sin tarjeta | ERROR |
| CP-006 | Monto límite permitido | $50.000 - Visa | APROBADA |
| CP-007 | Monto superior al límite | $50.001 - Visa | RECHAZADA |

Las pruebas verifican automáticamente los resultados esperados
y generan capturas de evidencia que se adjuntan al reporte HTML
de Playwright.

---

## Ejecución de pruebas

### Requisitos previos

- Node.js y npm instalados.
- Python 3.
- Git instalado.
- Acceso a una terminal.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Heilynmiya/payment-qa-automation.git
```

### 2. Ingresar al proyecto

```bash
cd payment-qa-automation
```

### 3. Instalar dependencias

```bash
npm ci
```

### 4. Instalar Chromium

```bash
npx playwright install --with-deps chromium
```

### 5. Ejecutar las pruebas

```bash
npx playwright test --project=chromium
```

Playwright inicia automáticamente el servidor local del simulador,
ejecuta los siete casos y genera el reporte HTML.

### 6. Visualizar los resultados

```bash
npx playwright show-report
```

El reporte permite consultar los resultados, los pasos de ejecución
y las capturas adjuntas a cada caso.

---

## Integración continua

El proyecto utiliza GitHub Actions para ejecutar automáticamente
las pruebas cuando se publican cambios en la rama `main`.

El workflow realiza las siguientes tareas:

1. Descarga el código del repositorio.
2. Configura Node.js.
3. Instala las dependencias del proyecto.
4. Prepara Chromium.
5. Ejecuta las pruebas automatizadas.
6. Guarda el reporte HTML como artefacto descargable.

Las ejecuciones se pueden consultar desde la pestaña
**Actions** del repositorio.

---

## 📸 Evidencias del proyecto

A continuación, se muestran capturas reales del simulador
y de las pruebas automatizadas con Playwright + TypeScript.

---

### 1. Simulador de pagos

Interfaz utilizada para ejecutar transacciones simuladas
y validar diferentes escenarios funcionales.

![Simulador de pagos](screenshots/simulador.png)

---

### 2. Resultados de las pruebas automatizadas

Reporte HTML de Playwright con los siete casos ejecutados
correctamente en Chromium.

![Reporte de Playwright](screenshots/reporte-playwright.png)

---

### 3. Ejecución y evidencia del caso CP-001

Detalle de los pasos automatizados para validar un pago
aprobado con Visa, incluyendo la captura generada.

![Evidencia CP-001](screenshots/evidencia-cp001.png)

---

## 🎯 Objetivos del proyecto

---

## Objetivos y próximos pasos

### Objetivos alcanzados

- Desarrollar un simulador de pagos para practicar automatización.
- Diseñar y automatizar siete escenarios funcionales.
- Aplicar análisis de valores límite.
- Implementar funciones reutilizables.
- Generar reportes HTML con evidencias.
- Configurar integración continua con GitHub Actions.
- Publicar el proyecto en GitHub Pages.

## Sobre mí

**Heilyn Adames**

QA especializada en pruebas funcionales y de integración,
con más de cinco años de experiencia en soluciones financieras,
adquirencia y medios de pago.

Actualmente estoy ampliando mis conocimientos hacia QA Automation,
trabajando con Playwright y TypeScript para automatizar
escenarios de prueba relacionados con mi experiencia profesional.

Este proyecto forma parte de mi proceso de aprendizaje
y desarrollo profesional.

---

### Contacto

- [GitHub](https://github.com/Heilynmiya)