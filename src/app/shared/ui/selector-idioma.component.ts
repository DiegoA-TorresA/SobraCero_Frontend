import { Component, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { TPipe } from '@shared/pipes/t.pipe';

/** Selector compacto y accesible de idioma (es_419 / en_US). */
@Component({
  imports: [TPipe],
  selector: 'app-selector-idioma',
  template: `
    <div class="lang" role="group" [attr.aria-label]="'Idioma / Language' | t">
      <button
        type="button"
        [class.activo]="i18n.idioma() === 'es-419'"
        [attr.aria-pressed]="i18n.idioma() === 'es-419'"
        (click)="i18n.cambiar('es-419')"
        [attr.title]="'Español (Latinoamérica)' | t"
      >
        {{ 'ES' | t }}
      </button>
      <button
        type="button"
        [class.activo]="i18n.idioma() === 'en-US'"
        [attr.aria-pressed]="i18n.idioma() === 'en-US'"
        (click)="i18n.cambiar('en-US')"
        [attr.title]="'English (US)' | t"
      >
        {{ 'EN' | t }}
      </button>
    </div>
  `,
  styles: `
    .lang {
      display: inline-flex;
      padding: 2px;
      border-radius: 999px;
      border: 1px solid var(--borde);
      background: var(--gris-claro);
    }
    button {
      position: relative;
      min-width: 34px;
      height: 28px;
      padding: 0 0.5rem;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: var(--texto-suave);
      font: 700 0.75rem/1 var(--fuente);
      cursor: pointer;
      touch-action: manipulation;
    }
    /* Zona táctil de 44 px de alto (el botón visible mide 28 px). */
    button::before {
      content: '';
      position: absolute;
      inset: -8px 0;
    }
    button.activo {
      background: var(--superficie);
      color: var(--verde-oscuro);
      box-shadow: var(--sombra-1);
    }
  `,
})
export class SelectorIdiomaComponent {
  protected readonly i18n = inject(I18nService);
}
