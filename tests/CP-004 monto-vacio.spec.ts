import { test, expect } from '@playwright/test';
import { procesarPago } from '../paymentHelper';

test('CP-004: Validar monto vacío', async ({ page }) => {

    await procesarPago(page, '', 'visa');

    await expect(page.locator('#resultado')).toHaveText(
        'ERROR: Debes ingresar un monto'
    );

    const evidencia = test.info().outputPath('monto-vacio.png');

    await page.screenshot({
        path: evidencia,
        fullPage: true
    });

    await test.info().attach('Evidencia - Monto vacío', {
        path: evidencia,
        contentType: 'image/png'
    });

});