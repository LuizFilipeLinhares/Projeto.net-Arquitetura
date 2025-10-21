import { Page, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import ExemploElements from '../elements/ExemploElements';
import BasePage from './BasePage';

export default class ExemploPage extends BasePage {
  readonly exemploElements: ExemploElements;

  constructor(readonly page: Page) {
    super(page);
    this.page = page;
    this.exemploElements = new ExemploElements(page);
  }

  async preencherCamposValidos(): Promise<void> {
    await this.exemploElements.getCampoNome().fill(faker.person.firstName());
    await this.exemploElements.getCampoEmail().fill(faker.internet.email());
    await this.exemploElements.getCampoTelefone().fill(faker.phone.number());
    await this.exemploElements.getCampoCidade().fill('Criciúma');
  }

  async enviarFormulario(): Promise<void> {
    await this.exemploElements.getCheckAceito().click();
    await this.exemploElements.getBotaoEnviar().click();
  }

  async validarEnvio(): Promise<void> {
    await expect(this.exemploElements.getMensagemSucesso()).toBeVisible();
  }
}
