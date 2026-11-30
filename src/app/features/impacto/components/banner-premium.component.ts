import { Component, input } from '@angular/core';
import { TPipe } from '@shared/pipes/t.pipe';

/** US26 — Invitación al Plan Premium cuando el comercio tiene Plan Gratis. */
@Component({
  imports: [TPipe],
  selector: 'app-banner-premium',
  template: `
    <section class="bp">
      <span class="bp__icono" aria-hidden="true">⭐</span>
      <div>
        <h2>{{ titulo() | t }}</h2>
        <p>
          {{ 'Con el' | t }} <strong>{{ 'Plan Premium' | t }}</strong>
          {{
            'anticipas tus excedentes por categoría, descargas tu reporte de impacto y obtienes el distintivo de empresa comprometida.'
              | t
          }}
        </p>
        <p class="texto-suave">
          {{ 'Para activarlo, solicita el cambio de plan al equipo de SobraCero.' | t }}
        </p>
      </div>
    </section>
  `,
  styles: `
    .bp {
      display: flex;
      gap: 1rem;
      align-items: start;
      padding: 1.5rem;
      border-radius: var(--radio-lg);
      background: linear-gradient(135deg, var(--tinte-naranja-bg), var(--tinte-naranja-bg-fuerte));
      border: 1px solid var(--tinte-naranja-borde);
    }
    .bp__icono {
      font-size: 2.25rem;
    }
    h2 {
      margin: 0 0 0.375rem;
      font-size: 1.1875rem;
    }
    p {
      margin: 0.25rem 0 0;
    }
  `,
})
export class BannerPremiumComponent {
  readonly titulo = input('Esta función es parte del Plan Premium');
}
