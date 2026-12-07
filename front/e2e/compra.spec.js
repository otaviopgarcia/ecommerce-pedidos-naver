import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('cadastra produto e cliente, compra e acompanha o pedido', async ({
  page,
}, testInfo) => {
  const sufixo = String(Date.now()).slice(-9);
  await page.goto('/admin/produtos');
  await page.getByLabel('Nome', { exact: true }).fill('Teclado ' + sufixo);
  await page.getByLabel('Categoria').fill('Periféricos');
  await page.getByLabel('Preço (R$)').fill('150.10');
  await page.getByLabel('Estoque').fill('3');
  await page.getByRole('button', { name: 'Salvar cadastro' }).click();
  await expect(page.getByText('Cadastro salvo.')).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('gestao-produtos.png') });

  await page.getByRole('link', { name: 'Clientes' }).click();
  await expect(page.getByRole('heading', { name: 'Gestão de Clientes' })).toBeVisible();
  await expect(page.getByText('Carregando…', { exact: true })).toBeHidden();
  await page.getByLabel('E-mail').fill('teste@example.com');
  await page.getByLabel('CPF').fill('85' + sufixo);
  await page.getByLabel('Telefone').fill('11912345678');
  await page.getByLabel('CEP').fill('13560001');
  await page.getByLabel('Endereço').fill('Rua Teste, 10');
  const nomeCliente = page.getByLabel('Nome', { exact: true });
  await nomeCliente.fill('Pessoa de Teste');
  await expect(nomeCliente).toHaveValue('Pessoa de Teste');
  await page.getByRole('button', { name: 'Salvar cadastro' }).click();
  await expect(page.getByText('Cadastro salvo.')).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('gestao-clientes.png') });

  await page.getByRole('link', { name: 'Catálogo' }).click();
  await page.getByRole('link', { name: 'Teclado ' + sufixo }).click();
  await page.getByRole('button', { name: 'Adicionar ao carrinho' }).click();
  await expect(page.getByRole('status')).toHaveText(
    'Produto adicionado ao carrinho.',
  );
  await page.getByRole('link', { name: 'Carrinho (1)' }).click();
  await page.getByRole('link', { name: 'Avançar para o Checkout' }).click();
  await page
    .getByRole('combobox', { name: 'Cliente', exact: true })
    .selectOption({ label: 'Pessoa de Teste' });
  await page.getByRole('combobox', { name: 'Resultado da simulação' }).selectOption('RECUSADO');
  await page.getByRole('button', { name: 'Finalizar pedido' }).click();
  await expect(page.getByRole('alert')).toContainText('recusado');
  await page.getByRole('combobox', { name: 'Resultado da simulação' }).selectOption('APROVADO');
  await page.screenshot({ path: testInfo.outputPath('checkout.png') });
  await page
    .getByRole('button', { name: 'Tentar pagamento novamente' })
    .click();
  await expect(page.getByText('Pagamento aprovado.')).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Linha do tempo' }),
  ).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('pedido.png') });

  for (const largura of [390, 768, 1280]) {
    await page.setViewportSize({ width: largura, height: 850 });
    await page.goto('/');
    await expect(
      page.getByRole('link', { name: 'Teclado ' + sufixo }),
    ).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    );
    expect(overflow).toBe(false);
    const auditoria = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(auditoria.violations.map((regra) => regra.id)).toEqual([]);
    await page.screenshot({
      path: testInfo.outputPath('catalogo-' + largura + '.png'),
    });
  }
});
