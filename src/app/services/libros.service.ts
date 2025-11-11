import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class LibrosService {
  private apiUrl = 'http://localhost:3000/api/libros';
  libros = signal<any[]>([]); // Signal para guardar lista de libros

  constructor(private http: HttpClient) {}

  cargarLibros() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => this.libros.set(data));
  }

  agregarLibro(libro: any) {
    return this.http.post(this.apiUrl, libro);
  }

  eliminarLibro(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
