import { Directive, ElementRef, inject, input } from '@angular/core';
import { MonitorDirective } from './monitor.directive';

@Directive({
  selector: 'a[appEnlaceSeguro]',
  standalone: true,
  host: {
    '(click)': 'alConfirmarSalirPagina($event)',
  },
  hostDirectives: [MonitorDirective],
})
export class EnlaceSeguroDirective {
  parametroConsulta = input('miapp', { alias: 'appEnlaceSeguro' });
  private referenciaElementoHost =
    inject<ElementRef<HTMLAnchorElement>>(ElementRef);
  constructor() {
    console.log('La directiva del enlace seguro esta activa');
  }

  alConfirmarSalirPagina(event: MouseEvent) {
    const quiereSalir = window.confirm(
      '¿Estás seguro de que deseas salir de la página?'
    );
    if (quiereSalir === true) {
      const direccion = this.referenciaElementoHost.nativeElement.href;
      (event.target as HTMLAnchorElement).href =
        direccion + '?from=' + this.parametroConsulta();
      return;
    }

    event.preventDefault();
  }
}
