import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '@core/i18n/i18n.service';
import { LandingFooterComponent } from '../components/landing-footer.component';
import { LandingHeaderComponent } from '../components/landing-header.component';

/**
 * Página pública de Términos y Condiciones de Servicio y Compromiso Ético.
 * Redactada según principios del Código de Ética ACM/IEEE, Código de Ética del CIP
 * y normativa peruana vigente (Ley N.° 30498 y Ley N.° 29733).
 */
@Component({
  selector: 'app-terminos-page',
  imports: [RouterLink, LandingHeaderComponent, LandingFooterComponent],
  template: `
    <app-landing-header />
    <main class="legal" aria-labelledby="legal-titulo">
      <div class="contenedor legal__contenido">
        <p class="legal__eyebrow">{{ i18n.t('legal.eyebrow') }}</p>
        <h1 id="legal-titulo">{{ i18n.t('legal.titulo') }}</h1>
        <p class="legal__actualizacion">{{ i18n.t('legal.actualizacion') }}</p>

        <section class="legal__seccion">
          <h2>{{ i18n.t('legal.s1.titulo') }}</h2>
          <p>{{ i18n.t('legal.s1.p') }}</p>
        </section>

        <section class="legal__seccion">
          <h2>{{ i18n.t('legal.s2.titulo') }}</h2>
          <ul>
            <li>
              <strong>{{ i18n.t('legal.s2.li1Label') }}</strong> {{ i18n.t('legal.s2.li1') }}
            </li>
            <li>
              <strong>{{ i18n.t('legal.s2.li2Label') }}</strong> {{ i18n.t('legal.s2.li2') }}
            </li>
            <li>
              <strong>{{ i18n.t('legal.s2.li3Label') }}</strong> {{ i18n.t('legal.s2.li3') }}
            </li>
          </ul>
        </section>

        <section class="legal__seccion">
          <h2>{{ i18n.t('legal.s3.titulo') }}</h2>
          <p>{{ i18n.t('legal.s3.p') }}</p>
          <ul>
            <li>
              <strong>{{ i18n.t('legal.s3.li1Label') }}</strong> {{ i18n.t('legal.s3.li1') }}
            </li>
            <li>
              <strong>{{ i18n.t('legal.s3.li2Label') }}</strong> {{ i18n.t('legal.s3.li2') }}
            </li>
            <li>
              <strong>{{ i18n.t('legal.s3.li3Label') }}</strong> {{ i18n.t('legal.s3.li3') }}
            </li>
          </ul>
        </section>

        <section class="legal__seccion">
          <h2>{{ i18n.t('legal.s4.titulo') }}</h2>
          <p>{{ i18n.t('legal.s4.p') }}</p>
        </section>

        <section class="legal__seccion">
          <h2>{{ i18n.t('legal.s5.titulo') }}</h2>
          <p>{{ i18n.t('legal.s5.p') }}</p>
        </section>

        <div class="legal__acciones">
          <a class="btn btn--primario" routerLink="/">{{ i18n.t('legal.volver') }}</a>
          <a class="btn btn--secundario" routerLink="/autenticacion/registro">{{
            i18n.t('legal.crearCuenta')
          }}</a>
        </div>
      </div>
    </main>
    <app-landing-footer />
  `,
  styles: `
    .legal {
      padding: 3rem 0 4.5rem;
      background: var(--fondo);
    }
    .legal__contenido {
      max-width: 800px;
    }
    .legal__eyebrow {
      display: inline-block;
      margin: 0 0 0.75rem;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      background: var(--eyebrow-bg);
      color: var(--verde-oscuro);
      font-weight: 600;
      font-size: 0.875rem;
    }
    h1 {
      margin: 0;
      font-size: clamp(1.75rem, 4vw, 2.5rem);
      font-weight: 800;
      color: var(--texto);
    }
    .legal__actualizacion {
      margin: 0.5rem 0 2rem;
      font-size: 0.875rem;
      color: var(--texto-suave);
    }
    .legal__seccion {
      margin-bottom: 1.5rem;
      padding: 1.25rem 1.5rem;
      border-radius: var(--radio-lg);
      background: var(--superficie);
      border: 1px solid var(--borde);
    }
    h2 {
      margin: 0 0 0.625rem;
      font-size: 1.125rem;
      color: var(--verde-oscuro);
    }
    p,
    li {
      color: var(--texto);
      line-height: 1.65;
    }
    ul {
      margin: 0.5rem 0 0;
      padding-left: 1.25rem;
      display: grid;
      gap: 0.5rem;
    }
    .legal__acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 2rem;
    }
  `,
})
export class TerminosPage {
  protected readonly i18n = inject(I18nService);
}
