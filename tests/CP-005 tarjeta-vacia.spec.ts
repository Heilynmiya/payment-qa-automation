import { test, expect } from '@playwright/test';
import { procesarPago } from '../paymentHelper';

test('CP-005: Validar tarjeta no seleccionada', async ({ page }) => {

    await procesarPago(page, '15000', '');

    await expect(page.locator('#resultado')).toHaveText(
        'ERROR: Debes seleccionar una tarjeta'
    );

    const evidencia = test.info().outputPath('tarjeta-vacia.png');

    await page.screenshot({
        path: evidencia,
        fullPage: true
    });

    await test.info().attach('Evidencia - Tarjeta no seleccionada', {
        path: evidencia,
        contentType: 'image/png'
    });

});