import { Injectable, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { I18nService } from './i18n.service';

/** Traduce el título de la pestaña (title de cada ruta) y lo actualiza al cambiar de idioma. */
@Injectable({ providedIn: 'root' })
export class TituloI18nStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly i18n = inject(I18nService);
  private ultimo: string | undefined;

  constructor() {
    super();
    effect(() => {
      this.i18n.idioma();
      if (this.ultimo) this.title.setTitle(this.traducir(this.ultimo));
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.ultimo = this.buildTitle(snapshot);
    if (this.ultimo) this.title.setTitle(this.traducir(this.ultimo));
  }

  /** "Mis reservas · SobraCero": se traduce la parte antes del separador. */
  private traducir(titulo: string): string {
    const [pagina, ...resto] = titulo.split(' · ');
    return [this.i18n.t(pagina), ...resto].join(' · ');
  }
}
