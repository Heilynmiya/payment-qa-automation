import { test, expect } from '@playwright/test';
import { procesarPago } from '../paymentHelper';

test('CP-001: Pago aprobado con Visa', async ({ page }) => {

    await procesarPago(page, '15000', 'visa');

    await expect(page.locator('#resultado')).toContainText('APROBADA');

    await page.screenshot({
    path: test.info().outputPath('evidencia-pago-aprobado.png'),
    fullPage: true
});

    await test.info().attach('Evidencia - Pago aprobado', {
    path: test.info().outputPath('evidencia-pago-aprobado.png'),
    contentType: 'image/png'
});


});