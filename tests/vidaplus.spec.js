const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('CT01 - página inicial é carregada com identificação do usuário', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Olá, Diogenes' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cardiologia', exact: true })).toBeVisible();
});

test('CT02 - navegação abre prontuário e histórico', async ({ page }) => {
  await page.getByRole('button', { name: 'Prontuário' }).click();
  await expect(page.getByRole('heading', { name: 'Histórico clínico' })).toBeVisible();
  await expect(page.getByText('Consulta de cardiologia')).toBeVisible();
});

test('CT03 - agenda consulta com dados válidos', async ({ page }) => {
  await page.getByRole('button', { name: 'Consultas' }).click();
  await page.getByLabel('Especialidade').selectOption({ label: 'Dermatologia' });
  await page.getByLabel('Profissional').selectOption({ label: 'Dra. Ana Lima' });
  await page.getByLabel('Data').fill('2027-02-10');
  await page.getByLabel('Modalidade').selectOption({ label: 'Teleconsulta' });
  await page.getByRole('button', { name: 'Confirmar agendamento' }).click();
  await expect(page.getByText('Consulta agendada com sucesso')).toBeVisible();
  await expect(page.locator('#appointments').getByText('Dermatologia', { exact: true })).toBeVisible();
});

test('CT04 - não permite agendamento com campos obrigatórios vazios', async ({ page }) => {
  await page.getByRole('button', { name: 'Consultas' }).click();
  await page.getByRole('button', { name: 'Confirmar agendamento' }).click();
  await expect(page.locator('#appointment-form')).toBeVisible();
  await expect(page.locator('#appointments').getByText('Dermatologia', { exact: true })).toHaveCount(0);
});

test('CT05 - cancela consulta existente', async ({ page }) => {
  await page.getByRole('button', { name: 'Consultas' }).click();
  await page.locator('.cancel-btn').first().click();
  await expect(page.getByText('Consulta de Cardiologia cancelada')).toBeVisible();
  await expect(page.locator('#appointments').getByText('Dr. Carlos Souza', { exact: false })).toHaveCount(0);
});

test('CT06 - teleconsulta inicia sala segura', async ({ page }) => {
  await page.getByRole('button', { name: 'Teleconsulta' }).click();
  await expect(page.getByText('Sala segura · Encriptada')).toBeVisible();
  await page.getByRole('button', { name: 'Entrar na sala' }).click();
  await expect(page.getByText('A sala segura foi aberta')).toBeVisible();
});

test('CT07 - painel administrativo exibe indicadores', async ({ page }) => {
  await page.getByRole('button', { name: 'Administração' }).click();
  await expect(page.getByText('Pacientes ativos')).toBeVisible();
  await expect(page.getByText('12.480')).toBeVisible();
});

test('CT08 - interface permanece responsiva em celular', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Olá, Diogenes' })).toBeVisible();
  await page.getByRole('button', { name: 'Consultas' }).click();
  await expect(page.getByRole('heading', { name: 'Agendar consulta' })).toBeVisible();
});
