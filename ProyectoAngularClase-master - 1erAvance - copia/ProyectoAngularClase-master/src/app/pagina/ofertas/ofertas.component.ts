import { Component } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritosService } from '../../servicios/favoritos.service';
import { Producto } from '../../model/producto.model';
import { Oferta } from '../../model/oferta.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ofertas',
  imports: [CommonModule],
  templateUrl: './ofertas.component.html',
  styleUrl: './ofertas.component.css'
})
export class OfertasComponent {
Productos : Oferta[] = [
  {
    id: 1,
    nombre: "Cien años de soledad",
    descripcion:"Autor: Gabriel García",
    precioAnterior: 29000,
    precio: 19000,
    imagen:"https://www.rae.es/sites/default/files/portada_cien_anos_de_soledad_0.jpg",
    disponibilidad: true,
    categoria: "Novela",
  },
  {
    id: 2,
    nombre: "El codigo Da Vinci",
    descripcion:"Autor: Dan Brown",
    precioAnterior: 20000,
    precio:13000,
    imagen:"https://images.cdn2.buscalibre.com/fit-in/360x360/49/54/4954e233ad1e1a43e3f8187cd91c6997.jpg",
    disponibilidad: true,
    categoria: "Novela",
  },
  {
    id: 3,
    nombre: "Los juegos del hambre",
    descripcion:"Autor: Suzzane Collins",
    precioAnterior: 30000,
    precio:22000,
    imagen:"https://contentv2.tap-commerce.com/cover/large/9789878120201_1.jpg?id_com=1156",
    disponibilidad: true,
    categoria: "Ciencia Ficcion",
  }
  
]
constructor(private carritoService: CarritoService, private favoritosService: FavoritosService){}
  //Metodo para agregar un producto y favorito en ofertas

  agregar(producto:Oferta){
    this.carritoService.agregarAlCarrito(producto)
    alert("Producto agregado al carrito")
  }
  agregarFav(producto:Oferta){
    this.favoritosService.agregarAlFavorito(producto)
    alert("Producto agregado a favoritos")
  }
}

