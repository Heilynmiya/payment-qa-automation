import { test, expect } from '@playwright/test';
import { procesarPago } from '../paymentHelper';

test('CP-006: Pago aprobado con monto límite', async ({ page }) => {

    await procesarPago(page, '50000', 'visa');

    await expect(page.locator('#resultado')).toHaveText(
        'APROBADA: Pago de $50000 con tarjeta visa'
    );

    const evidencia = test.info().outputPath('monto-limite-aprobado.png');

    await page.screenshot({
        path: evidencia,
        fullPage: true
    });

    await test.info().attach('Evidencia - Monto límite aprobado', {
        path: evidencia,
        contentType: 'image/png'
    });

});