import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const width of [390, 768, 1440]) {
  test(`Spanish and English render without overflow at ${width}px`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.getByRole('heading', { name: 'LABORATORIO' })).toBeVisible();
    await page.getByRole('button', { name: /Cambiar a inglés/ }).press('Enter');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveTitle(/Your face/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Mexico City/);
    await expect(page.getByRole('heading', { name: 'SOUND LAB' })).toBeVisible();
    const release = page.getByRole('link', { name: '2023 Rizoma' });
    await expect(release).toHaveAttribute('href', 'https://austin-tv.bandcamp.com/album/rizoma');
    await expect(release).toHaveAttribute('rel', 'noopener noreferrer');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(errors).toEqual([]);
  });
}

test('mobile navigation works from the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menú' });
  const nav = page.getByRole('navigation');
  await menu.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(nav.getByRole('link', { name: 'EL UNIVERSO' })).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#music$/);
  await expect(page.locator('#music')).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.press('Enter');
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('FAQ contains focus, answers known topics, and restores focus', async ({ page }) => {
  await page.goto('/');
  const launcher = page.getByRole('button', { name: 'Preguntas frecuentes' });
  await launcher.press('Enter');
  const dialog = page.getByRole('dialog');
  const question = dialog.getByRole('textbox');
  await expect(question).toBeFocused();
  await question.fill('¿Hay conciertos?');
  await question.press('Enter');
  await expect(dialog.getByRole('log')).toContainText('cuando estén confirmadas');
  await question.fill('¿Qué tiempo hace?');
  await question.press('Enter');
  await expect(dialog.getByRole('log')).toContainText('Prueba con una pregunta');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(launcher).toBeFocused();
});

test('audio starts by keyboard, replaces the previous tone and stops', async ({ page }) => {
  await page.goto('/');
  const earth = page.getByRole('button', { name: /TIERRA/ });
  const water = page.getByRole('button', { name: /AGUA/ });
  await expect(earth).toHaveAttribute('aria-pressed', 'false');
  await earth.press('Enter');
  await expect(earth).toHaveAttribute('aria-pressed', 'true');
  await water.press('Enter');
  await expect(earth).toHaveAttribute('aria-pressed', 'false');
  await expect(water).toHaveAttribute('aria-pressed', 'true');
  await water.press('Enter');
  await expect(water).toHaveAttribute('aria-pressed', 'false');
});

test('audio failure has a localized status', async ({ page }) => {
  await page.addInitScript(() => {
    window.AudioContext = undefined;
    window.webkitAudioContext = undefined;
  });
  await page.goto('/');
  await page.getByRole('button', { name: /TIERRA/ }).press('Enter');
  await expect(page.getByRole('status')).toHaveText('El audio no está disponible en este navegador.');
});

test('homepage passes the automated accessibility scan', async ({ page }) => {
  await page.goto('/');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
