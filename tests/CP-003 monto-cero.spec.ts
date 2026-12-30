import { test, expect } from '@playwright/test';
import { procesarPago } from '../paymentHelper';

test('CP-003: Validar monto igual a cero', async ({ page }) => {

    await procesarPago(page, '0', 'amex');

    await expect(page.locator('#resultado')).toHaveText(
        'ERROR: El monto debe ser mayor a cero'
    );

    const evidencia = test.info().outputPath('monto-cero.png');

    await page.screenshot({
        path: evidencia,
        fullPage: true
    });

    await test.info().attach('Evidencia - Monto cero', {
        path: evidencia,
        contentType: 'image/png'
    });

});