import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Producto } from '../../model/producto.model';
import { FavoritosService } from '../../servicios/favoritos.service';
import { CarritoService } from '../../servicios/carrito.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-home',
  imports: [NgIf,NgFor,CommonModule,RouterModule,FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  Productos : Producto[] = [
  {
    id: 1,
    nombre: "El señor de los anillos",
    descripcion:"Autor: J.J.R Tolkien",
    precio:29000,
    imagen:"https://images.cdn1.buscalibre.com/fit-in/360x360/66/1a/661a3760157941a94cb8db3f5a9d5060.jpg",
    disponibilidad: true,
    categoria: "Ciencia Ficcion",
  },
  {
    id: 2,
    nombre: "Sin novedad en el frente",
    descripcion:"Autor: Erich Maria Remarque",
    precio:13000,
    imagen:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9rXGlDVJbDbpB2OPKTcGqtppfmf6m6SRtwQ&s",
    disponibilidad: true,
    categoria:'',
  },
  {
    id: 3,
    nombre: "Harry Potter La piedra filosofal",
    descripcion:"Autor: J.K Rowling",
    precio:22000,
    imagen:"https://images.cdn2.buscalibre.com/fit-in/360x360/e6/5f/e65f54742ad7bbc41903d17f75b77d78.jpg",
    disponibilidad: true,
    categoria: "Ciencia Ficcion",
  }
  ]
  constructor(private carritoService: CarritoService, private favoritosService: FavoritosService){}
    //Metodo para agregar un producto
  
    agregar(producto:Producto){
      this.carritoService.agregarAlCarrito(producto)
      alert("Producto agregado al carrito")
    }
    agregarFav(producto:Producto){
      this.favoritosService.agregarAlFavorito(producto)
      alert("Producto agregado a favoritos")
    }
  }


