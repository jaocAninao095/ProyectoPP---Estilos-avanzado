import { Component, OnInit } from '@angular/core';
import { Producto } from '../../model/producto.model';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritosService } from '../../servicios/favoritos.service';
@Component({
  selector: 'app-favorito',
  imports: [CommonModule, ],
  templateUrl: './favorito.component.html',
  styleUrl: './favorito.component.css'
})
export class FavoritoComponent implements OnInit{
  productosEnFavorito: {producto: Producto; cantidad : number}[] = []
  productosEnCarrito: {producto: Producto; cantidad : number}[] = []
  constructor(private carritoService: CarritoService, private favoritosService: FavoritosService){}

  ngOnInit(): void {
    this.favoritosService.favorito$.subscribe((productos) => {
      this.productosEnFavorito = productos;
    });
  }

  eliminarProducto(productoId: number){
    this.favoritosService.eliminarDelFavorito(productoId)
  }

  vaciarFavorito(){
    this.favoritosService.vaciarFavorito()
  }



  vaciarCarrito(){
    this.carritoService.vaciarCarrito()
  }
  realizarCompra(){
    alert("Compra Realizada")
    this.vaciarCarrito()
  }
  agregarCarrito(producto:Producto){
    this.carritoService.agregarAlCarrito(producto)
  }
}

