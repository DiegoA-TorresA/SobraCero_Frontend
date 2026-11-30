import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from '@core/i18n/i18n.service';
import { aDate } from '@core/utils/fechas';

const formatos = (locale: string) => ({
  hora: new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', hour12: true }),
  dia: new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short' }),
});
const POR_LOCALE: Record<string, ReturnType<typeof formatos>> = {};

/**
 * Etiqueta del informe (Labeling Systems): "Vence hoy a las 7:00 p. m."
 * Uso: {{ oferta.recojoHasta | fechaExacta }}  -> "hoy a las 9:00 p. m."
 *      {{ oferta.venceEl | fechaExacta: 'dia' }} -> "hoy" / "mañana" / "sáb, 8 nov"
 */
// Impuro para que cambie al elegir otro idioma (formatear una fecha es barato).
@Pipe({ name: 'fechaExacta', pure: false })
export class FechaExactaPipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(
    iso: string | null | undefined,
    modo: 'completa' | 'dia' | 'hora' = 'completa',
  ): string {
    if (!iso) return '—';
    const locale = this.i18n.locale();
    const { hora, dia } = (POR_LOCALE[locale] ??= formatos(locale));
    const d = aDate(iso);
    const hoy = new Date();
    const manana = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 1);
    const mismoDia = (a: Date, b: Date) => a.toDateString() === b.toDateString();
    const nombreDia = mismoDia(d, hoy)
      ? this.i18n.t('hoy')
      : mismoDia(d, manana)
        ? this.i18n.t('mañana')
        : dia.format(d);
    if (modo === 'dia') return nombreDia;
    if (modo === 'hora') return hora.format(d);
    return this.i18n.f('{dia} a las {hora}', { dia: nombreDia, hora: hora.format(d) });
  }
}
