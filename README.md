# 💳 Payment QA Automation | Playwright + TypeScript

[![Pruebas automatizadas con Playwright](https://github.com/Heilynmiya/payment-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/Heilynmiya/payment-qa-automation/actions/workflows/playwright.yml)

## 🔗 Enlaces del proyecto

💳 **[Probar el simulador de pagos](https://heilynmiya.github.io/payment-qa-automation/)**

🧪 **[Ver ejecuciones de Playwright + TypeScript en GitHub Actions](https://github.com/Heilynmiya/payment-qa-automation/actions/workflows/playwright.yml)**

## 📌 Descripción

Proyecto personal de aprendizaje de QA Automation, enfocado en pruebas funcionales de un simulador de pagos.

Este proyecto forma parte de mi transición de QA Manual hacia QA Automation, aplicando mi experiencia en adquirencia y medios de pago.

El objetivo es desarrollar un entorno sencillo donde pueda diseñar, ejecutar y automatizar diferentes escenarios de prueba utilizando Playwright.

## 🛠️ Tecnologías utilizadas

- HTML: estructura del simulador.
- CSS: diseño de la interfaz.
- JavaScript: lógica de las transacciones simuladas.
- TypeScript: desarrollo de las pruebas automatizadas.
- Playwright: automatización de pruebas funcionales.
- Node.js: entorno de ejecución.
- GitHub Codespaces: entorno de desarrollo.

## 💳 Funcionalidades del simulador

El simulador permite:

- Ingresar montos.
- Seleccionar tarjetas Visa, Mastercard y Amex.
- Simular pagos aprobados.
- Simular pagos rechazados.
- Validar montos incorrectos.
- Validar campos obligatorios.

Todas las transacciones son simuladas. No se procesan pagos reales.

## 🧪 Casos de prueba automatizados

| ID | Escenario | Resultado esperado |
|---|---|---|
| CP-001 | Pago de $15.000 con Visa | APROBADA |
| CP-002 | Pago de $75.000 con Mastercard | RECHAZADA |
| CP-003 | Pago con monto cero | ERROR |
| CP-004 | Pago con monto vacío | ERROR |
| CP-005 | Pago sin seleccionar tarjeta | ERROR |
| CP-006 | Pago de $50.000 | APROBADA |
| CP-007 | Pago de $50.001 | RECHAZADA |

## 🚀 Cómo ejecutar las pruebas

### 1. Instalar dependencias

```bash
npm install
```

### 2. Instalar Chromium

```bash
npx playwright install chromium
```

### 3. Ejecutar las pruebas

```bash
npx playwright test --project=chromium
```

Playwright iniciará automáticamente el servidor del simulador.

### 4. Visualizar el reporte HTML

```bash
npx playwright show-report
```

## 📸 Evidencias

### 💳 Simulador de pagos

![Simulador de pagos](screenshots/simulador.png)

### 📊 Reporte de pruebas automatizadas

![Reporte de Playwright - 7 pruebas exitosas](screenshots/reporte-playwright.png)

Cada prueba genera automáticamente una captura de pantalla.

Las evidencias se guardan en la carpeta `test-results` y se adjuntan al reporte HTML de Playwright.

## 🎯 Objetivos del proyecto

- Aplicar conceptos de QA Automation.
- Diseñar escenarios positivos y negativos.
- Practicar análisis de valores límite.
- Reutilizar código mediante funciones.
- Automatizar validaciones funcionales.
- Generar reportes y evidencias.
- Fortalecer mis conocimientos de Playwright y TypeScript.

## 👩‍💻 Autora

**Heilyn Adames**

QA Manual especializada en adquirencia y medios de pago.

Actualmente ampliando mis conocimientos hacia QA Automation.