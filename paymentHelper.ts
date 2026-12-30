import { Page } from '@playwright/test';

export async function procesarPago(
    page: Page,
    monto: string,
    tarjeta: string
) {
    await page.goto('http://localhost:8000');

    await page.locator('#monto').fill(monto);

    await page.locator('#tarjeta').selectOption(tarjeta);

    await page.locator('#procesarPago').click();
}