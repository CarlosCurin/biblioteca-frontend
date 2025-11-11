import { Component, inject } from '@angular/core';
import { LibrosService } from '../../services/libros.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agregar-libro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './agregar-libro.component.html'
})
export class AgregarLibroComponent {
  servicio = inject(LibrosService);
  router = inject(Router);

  libro = { titulo: '', autor: '', categoria: '' };

  guardar() {
    this.servicio.agregarLibro(this.libro).subscribe(() => {
      alert('Libro agregado con éxito');
      this.router.navigate(['/libros']);
    });
  }
}
