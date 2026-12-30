import { test, expect } from '@playwright/test';
import { procesarPago } from '../paymentHelper';

test('CP-002: Pago rechazado con Mastercard', async ({ page }) => {

    await procesarPago(page, '75000', 'mastercard');

    await expect(page.locator('#resultado')).toContainText(
        'RECHAZADA: El monto supera el límite permitido'
    );

    const evidencia = test.info().outputPath('pago-rechazado.png');

    await page.screenshot({
        path: evidencia,
        fullPage: true
    });

    await test.info().attach('Evidencia - Pago rechazado', {
        path: evidencia,
        contentType: 'image/png'
    });

});