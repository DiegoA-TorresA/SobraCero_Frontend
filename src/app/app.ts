import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastsComponent } from '@shared/ui/toasts.component';
import { AvisoServidorComponent } from '@shared/ui/aviso-servidor.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastsComponent, AvisoServidorComponent],
  template: `<router-outlet /><app-toasts /><app-aviso-servidor />`,
})
export class App {}
