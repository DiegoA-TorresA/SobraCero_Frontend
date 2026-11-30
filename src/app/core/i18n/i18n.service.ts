import { Injectable, effect, signal } from '@angular/core';
import { Idioma, TRADUCCIONES } from './traducciones';
import { TEXTOS_EN } from './textos-en';

const CLAVE_IDIOMA = 'sobracero.idioma';

/**
 * Servicio de internacionalización (i18n) con soporte para
 * Latin American Spanish (es_419 -> es-419) y English (en_US -> en-US).
 * Persiste la elección en localStorage y actualiza <html lang="..."> para accesibilidad (a11y).
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly idioma = signal<Idioma>(this.leerIdiomaInicial());

  constructor() {
    effect(() => {
      const lang = this.idioma();
      document.documentElement.lang = lang;
      try {
        localStorage.setItem(CLAVE_IDIOMA, lang);
      } catch {
        // Sin acceso a localStorage
      }
    });
  }

  cambiar(idioma: Idioma): void {
    this.idioma.set(idioma);
  }

  /**
   * Devuelve el texto en el idioma activo. Acepta claves ('nav.login') o el texto en español
   * ('Mis reservas'): en inglés se busca en TEXTOS_EN y, si no está, se deja en español.
   */
  t(clave: string): string {
    const idioma = this.idioma();
    const dic = TRADUCCIONES[idioma];
    return (
      dic[clave] ??
      (idioma === 'en-US' ? TEXTOS_EN[clave] : undefined) ??
      TRADUCCIONES['es-419'][clave] ??
      clave
    );
  }

  /**
   * Traduce un texto con valores: f('{nombre} fue validado.', { nombre }) -> "Panadería Rosa was approved."
   * La clave es el texto en español con {marcadores}.
   */
  f(clave: string, valores: Record<string, string | number>): string {
    let texto = this.t(clave);
    for (const [k, v] of Object.entries(valores)) texto = texto.split(`{${k}}`).join(String(v));
    return texto;
  }

  /** Locale para Intl (fechas y números). */
  locale(): string {
    return this.idioma() === 'en-US' ? 'en-US' : 'es-PE';
  }

  private leerIdiomaInicial(): Idioma {
    try {
      const guardado = localStorage.getItem(CLAVE_IDIOMA);
      if (guardado === 'en-US' || guardado === 'es-419') return guardado;
    } catch {
      // Ignorar si no hay almacenamiento
    }
    return 'es-419';
  }
}
