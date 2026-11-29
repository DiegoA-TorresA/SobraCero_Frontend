import { Component, input } from '@angular/core';
import { Comercio } from '@core/models';

/** US18 — Aviso cuando la cuenta del comercio aún no está validada o fue rechazada. */
@Component({
  selector: 'app-aviso-cuenta',
  template: `
    @if (comercio(); as c) {
      @if (c.estado === 'PENDIENTE') {
        <div class="aviso aviso--pendiente" role="status">
          <strong>⏳ Tu cuenta está en revisión.</strong>
          Un administrador validará tus datos (RUC y dirección). Podrás publicar ofertas apenas se
          apruebe.
        </div>
      } @else if (c.estado === 'RECHAZADA') {
        <div class="aviso aviso--rechazada" role="alert">
          <strong>Tu cuenta fue rechazada.</strong>
          @if (c.motivoRechazo) {
            Motivo: {{ c.motivoRechazo }}.
          }
          Escríbenos para corregir tus datos.
        </div>
      }
    }
  `,
  styles: `
    .aviso {
      margin-bottom: 1.25rem;
      padding: 1rem 1.125rem;
      border-radius: var(--radio);
      line-height: 1.5;
    }
    .aviso--pendiente {
      background: var(--tinte-naranja-bg);
      color: var(--tinte-naranja-texto);
      border: 1px solid var(--tinte-naranja-borde);
    }
    .aviso--rechazada {
      background: var(--tinte-rojo-bg);
      color: var(--tinte-rojo-texto);
      border: 1px solid var(--tinte-rojo-borde);
    }
  `,
})
export class AvisoCuentaComponent {
  readonly comercio = input<Comercio | undefined>();
}
