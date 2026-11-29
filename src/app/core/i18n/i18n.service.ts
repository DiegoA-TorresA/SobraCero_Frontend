import { Injectable, effect, signal } from '@angular/core';
import { Idioma, TRADUCCIONES } from './traducciones';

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

  t(clave: string): string {
    const dic = TRADUCCIONES[this.idioma()];
    return dic[clave] ?? TRADUCCIONES['es-419'][clave] ?? clave;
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
