import { Locator, Page } from '@playwright/test';
import BaseElements from './BaseElements';

export default class ExemploElements extends BaseElements {
  constructor(readonly page: Page) {
    super(page);
    this.page = page;
  }

  getCampoNome(): Locator {
    return this.page.locator('input[name="nome"]');
  }

  getCampoEmail(): Locator {
    return this.page.locator('input[name="email"]');
  }

  getCampoTelefone(): Locator {
    return this.page.locator('input[name="telefone"]');
  }

  getCampoCidade(): Locator {
    return this.page.locator('input[name="cidade"]');
  }

  getCheckAceito(): Locator {
    return this.page.locator('#checkbox');
  }

  getBotaoEnviar(): Locator {
    return this.page.locator('button[type="submit"]').nth(1);
  }

  getMensagemSucesso(): Locator {
    return this.page.locator('text=Mensagem enviada com sucesso!').nth(0);
  }
}
