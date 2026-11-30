import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';

/**
 * Traduce un texto fijo de la interfaz: {{ 'Mis reservas' | t }}.
 * La clave es el propio texto en español; si no hay traducción para el idioma activo, se muestra tal cual.
 * Es impuro para que la vista se actualice apenas se cambia el idioma.
 */
@Pipe({ name: 't', pure: false })
export class TPipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(texto: string | null | undefined): string {
    return texto ? this.i18n.t(texto) : '';
  }
}
