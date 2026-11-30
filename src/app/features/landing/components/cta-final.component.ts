import { RevelarDirective } from '@shared/ui/revelar.directive';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';

/** US23 — Registro desde la landing: llamada final. */
@Component({
  selector: 'app-cta-final',
  imports: [RevelarDirective, RouterLink],
  template: `
    <section class="cta" aria-labelledby="cta-titulo">
      <div class="contenedor">
        <div class="cta__caja" appRevelar>
          <div>
            <h2 id="cta-titulo">{{ i18n.t('cta.titulo') }}</h2>
            <p>{{ i18n.t('cta.sub') }}</p>
          </div>
          <div class="cta__botones">
            <a class="btn btn--primario cta__btn" routerLink="/autenticacion/registro">{{
              i18n.t('cta.crear')
            }}</a>
            <a class="btn btn--secundario cta__btn" routerLink="/autenticacion/login">{{
              i18n.t('cta.yaTengo')
            }}</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .cta {
      padding: 4rem 0 5rem;
      background: var(--superficie);
    }
    .cta__caja {
      display: grid;
      gap: 1.5rem;
      align-items: center;
      padding: 2rem 1.5rem;
      border-radius: 24px;
      background: var(--cta-caja-bg);
      border: 1px solid var(--cta-caja-borde);
    }
    h2 {
      margin: 0;
      font-size: clamp(1.5rem, 3.5vw, 2.125rem);
      font-weight: 800;
      color: var(--texto);
    }
    p {
      margin: 0.5rem 0 0;
      color: var(--texto-suave);
      font-size: 1.0625rem;
    }
    .cta__botones {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
    }
    .cta__btn {
      min-height: 52px;
      padding: 0 1.5rem;
      font-size: 1.0625rem;
      text-align: center;
      white-space: nowrap;
    }
    @media (max-width: 540px) {
      .cta__botones {
        gap: 0.5rem;
      }
      .cta__btn {
        flex: 1 1 0;
        min-height: 48px;
        padding: 0.5rem clamp(0.375rem, 2vw, 0.75rem);
        font-size: clamp(0.75rem, 3.2vw, 0.9375rem);
      }
    }
    /* En teléfonos angostos (y con textos más largos, como en inglés) los botones van uno debajo del otro. */
    @media (max-width: 400px) {
      .cta__botones {
        flex-direction: column;
        align-items: stretch;
      }
      .cta__btn {
        flex: none;
        white-space: normal;
        font-size: 1rem;
      }
    }
    @media (min-width: 900px) {
      .cta__caja {
        grid-template-columns: 1fr auto;
        padding: 3rem;
      }
    }
  `,
})
export class CtaFinalComponent {
  protected readonly i18n = inject(I18nService);
}
