import { test, expect } from '@playwright/test';
import { procesarPago } from '../paymentHelper';

test('CP-007: Pago rechazado por superar el límite', async ({ page }) => {

    await procesarPago(page, '50001', 'visa');

    await expect(page.locator('#resultado')).toHaveText(
        'RECHAZADA: El monto supera el límite permitido'
    );

    const evidencia = test.info().outputPath('monto-limite-rechazado.png');

    await page.screenshot({
        path: evidencia,
        fullPage: true
    });

    await test.info().attach('Evidencia - Monto límite rechazado', {
        path: evidencia,
        contentType: 'image/png'
    });

});