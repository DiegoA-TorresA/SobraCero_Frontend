import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { TPipe } from '@shared/pipes/t.pipe';

@Component({
  selector: 'app-landing-footer',
  imports: [TPipe, RouterLink],
  template: `
    <footer class="lf">
      <div class="contenedor lf__grid">
        <div>
          <p class="lf__logo">{{ '🍃 Sobra' | t }}<strong>Cero</strong></p>
          <p class="lf__mision">{{ i18n.t('footer.mision') }}</p>
        </div>
        <nav [attr.aria-label]="i18n.t('footer.plataforma')">
          <p class="lf__titulo">{{ i18n.t('footer.plataforma') }}</p>
          <a routerLink="/" fragment="como-funciona">{{ i18n.t('footer.comoFunciona') }}</a>
          <a routerLink="/nuestro-impacto">{{ i18n.t('footer.nuestroImpacto') }}</a>
          <a routerLink="/autenticacion/login">{{ i18n.t('footer.login') }}</a>
          <a routerLink="/terminos">{{ i18n.t('footer.terminos') }}</a>
        </nav>
        <nav [attr.aria-label]="i18n.t('footer.unete')">
          <p class="lf__titulo">{{ i18n.t('footer.unete') }}</p>
          <a routerLink="/autenticacion/registro" [queryParams]="{ rol: 'CONSUMIDOR' }">{{
            i18n.t('footer.soyConsumidor')
          }}</a>
          <a routerLink="/autenticacion/registro" [queryParams]="{ rol: 'COMERCIO' }">{{
            i18n.t('footer.tengoComercio')
          }}</a>
          <a routerLink="/autenticacion/registro" [queryParams]="{ rol: 'ORGANIZACION' }">{{
            i18n.t('footer.soyOng')
          }}</a>
        </nav>
      </div>
      <div class="contenedor lf__legal">
        <span>© {{ anio }} {{ i18n.t('footer.legal') }}</span>
        <a routerLink="/terminos">{{ i18n.t('footer.terminosLargo') }}</a>
      </div>
    </footer>
  `,
  styles: `
    .lf {
      background: #0b1f17;
      color: #d1d5db;
      padding: 3.5rem 0 1.5rem;
    }
    .lf__grid {
      display: grid;
      gap: 2rem;
    }
    .lf__logo {
      font-size: 1.375rem;
      color: #fff;
      margin: 0 0 0.5rem;
    }
    .lf__logo strong {
      color: var(--verde);
    }
    .lf__mision {
      max-width: 22rem;
      margin: 0;
      color: #9ca3af;
    }
    .lf__titulo {
      color: #fff;
      font-weight: 700;
      margin: 0 0 0.75rem;
    }
    nav {
      display: grid;
      gap: 0.5rem;
      align-content: start;
    }
    nav a {
      color: #d1d5db;
      text-decoration: none;
    }
    @media (hover: hover) and (pointer: fine) {
      nav a:hover {
        color: #6ee7b7;
      }
    }
    .lf__legal {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.75rem;
      margin-top: 2.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #1f3a2e;
      font-size: 0.875rem;
      color: #9ca3af;
    }
    .lf__legal a {
      color: #6ee7b7;
      text-decoration: none;
    }
    @media (min-width: 768px) {
      .lf__grid {
        grid-template-columns: 2fr 1fr 1fr;
      }
    }
  `,
})
export class LandingFooterComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly anio = new Date().getFullYear();
}
