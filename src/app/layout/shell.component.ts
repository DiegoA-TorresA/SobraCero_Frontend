import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SesionService } from '@core/auth/sesion.service';
import { MENU_POR_ROL } from '@core/auth/rutas-por-rol';
import { I18nService } from '@core/i18n/i18n.service';
import { SelectorIdiomaComponent } from '@shared/ui/selector-idioma.component';
import { NotificacionesEstadoService } from './notificaciones-estado.service';
import { PerfilPanelComponent } from './perfil/perfil-panel.component';
import { TPipe } from '@shared/pipes/t.pipe';

/**
 * Layout de la zona privada: barra superior global (logo, idioma, notificaciones, perfil),
 * menú lateral por rol en escritorio y barra inferior en móvil.
 */
@Component({
  selector: 'app-shell',
  imports: [
    TPipe,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    PerfilPanelComponent,
    SelectorIdiomaComponent,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  protected readonly sesion = inject(SesionService);
  protected readonly notis = inject(NotificacionesEstadoService);
  protected readonly i18n = inject(I18nService);
  private readonly router = inject(Router);

  protected readonly menu = computed(() => {
    const rol = this.sesion.rol();
    return rol ? MENU_POR_ROL[rol] : [];
  });
  protected readonly nombreRol = computed(() => {
    const rol = this.sesion.rol();
    return rol ? this.i18n.t(`rol.${rol}`) : '';
  });
  protected readonly iniciales = computed(() =>
    (this.sesion.usuario()?.nombre ?? '?')
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join(''),
  );
  /** Panel de perfil (modal en escritorio, panel inferior en celular). */
  protected readonly perfilAbierto = signal(false);
  protected readonly anio = new Date().getFullYear();

  constructor() {
    this.notis.iniciarSondeo(inject(DestroyRef));
  }

  irANotificaciones(): void {
    this.router.navigateByUrl('/notificaciones');
  }
}
