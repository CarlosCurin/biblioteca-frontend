import { Component, OnInit, inject } from '@angular/core';
import { LibrosService } from '../../services/libros.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-libros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-libros.component.html'
})
export class ListaLibrosComponent implements OnInit {
  servicio = inject(LibrosService);

  ngOnInit() {
    this.servicio.cargarLibros();
  }

  eliminar(id: string) {
    this.servicio.eliminarLibro(id).subscribe(() => this.servicio.cargarLibros());
  }
}
