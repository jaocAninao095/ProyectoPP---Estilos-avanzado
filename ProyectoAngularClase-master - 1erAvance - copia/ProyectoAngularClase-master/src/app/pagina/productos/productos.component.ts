import { CommonModule, NgClass, NgFor, NgIf } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Producto } from '../../model/producto.model';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritosService } from '../../servicios/favoritos.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [NgFor, NgIf, CommonModule, RouterModule,FormsModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {
  /*productos= [
    {nombre: "Producto 1", precio: 100},
    {nombre: "Producto 2", precio: 150},
    {nombre: "Producto 3", precio: 200}
  ]
  
  usuario={
    nombre: "Daniel",
    activo: true,
  }
  
  autos=[
    {nombre: "Ford mustang", precio: 100, img: "https://noticiassobreruedas.com.ar/wp-content/uploads/2023/08/Ford-Mustang-GTD-4.jpg"},
    {nombre: "Chevrolet Camaro", precio: 120, img: "https://hips.hearstapps.com/es.h-cdn.co/cades/contenidos/4864/chevrolet-camaro-transforme.jpg"},
    {nombre: "Ford challenger", precio: 150, img: "https://atl.images.passionperformance.ca/content/photos/52/56/525636-dodge-challenger-d-occasion-quelle-version-choisir.jpeg"}
  ]
  }
  */

  Productos: Producto[] = [
    {
      id: 1,
      nombre: "El señor de los anillos",
      descripcion: "Autor: J.J.R Tolkien",
      precio: 29000,
      imagen: "https://images.cdn1.buscalibre.com/fit-in/360x360/66/1a/661a3760157941a94cb8db3f5a9d5060.jpg",
      disponibilidad: true,
      categoria: "Ciencia Ficcion",

    },
    {
      id: 2,
      nombre: "Sin novedad en el frente",
      descripcion: "Autor: Erich Maria Remarque",
      precio: 13000,
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9rXGlDVJbDbpB2OPKTcGqtppfmf6m6SRtwQ&s",
      disponibilidad: true,
      categoria: "Novela",
    },
    {
      id: 3,
      nombre: "Harry Potter La piedra filosofal",
      descripcion: "Autor: J.K Rowling",
      precio: 22000,
      imagen: "https://images.cdn2.buscalibre.com/fit-in/360x360/e6/5f/e65f54742ad7bbc41903d17f75b77d78.jpg",
      disponibilidad: true,
      categoria: "Ciencia Ficcion",
    },
    {
      id: 4,
      nombre: "1984",
      descripcion: "Autor: George orwell",
      precio: 56000,
      imagen: "https://images.cdn1.buscalibre.com/fit-in/360x360/ab/54/ab54a82815e061d7fc8f22bcd22f2605.jpg",
      disponibilidad: true,
      categoria: "Ciencia Ficcion",
    },
    {
      id: 5,
      nombre: "Don quijote de la mancha",
      descripcion: "Autor: Miguel de Cervantes",
      precio: 22000,
      imagen: "https://th.bing.com/th/id/R.acb849d06a03277e09910511f3f0f157?rik=jieXhOSaEagD1Q&riu=http%3a%2f%2f3.bp.blogspot.com%2f-9qnowouOH7A%2fUbD8EiJifgI%2fAAAAAAAACFk%2fmLfuFCvp5qM%2fs1600%2fdon-quijote-de-la-mancha-cervantes-edic-anaconda_MLA-F-139991622_1763.jpg&ehk=wb9LrXC9LYGJMFSNIHiokUyTIecqn6w4GPlZ0tryRWw%3d&risl=&pid=ImgRaw&r=0",
      disponibilidad: true,
      categoria: "Novela",
    },
    {
      id: 6,
      nombre: "La divina comedia",
      descripcion: "Autor: Dante Alighieri",
      precio: 56000,
      imagen: "https://www.polifemo.com/static/img/portadas/_visd_0000JPG01PH8.jpg",
      disponibilidad: true,
      categoria: "Epopeya",
    },
    {
      id: 7,
      nombre: "La Odisea",
      descripcion: "Autor: Homero",
      precio: 54000,
      imagen: "https://th.bing.com/th/id/R.3024817bfee5a6fe57c4807448102b26?rik=b73haAKloi2cWA&riu=http%3a%2f%2fdata.ecasals.net%2fimg%2f04%2fg%2f9788498253351_04_g.jpg&ehk=c9ZWZpuULIaPAcxaRD8CGuRi%2falHFI5ztZU28kTEKe8%3d&risl=&pid=ImgRaw&r=0",
      disponibilidad: true,
      categoria: "Epopeya",
    },
    {
      id: 8,
      nombre: "Historia de dos ciudades",
      descripcion: "Autor: Charles Dickens",
      precio: 76000,
      imagen: "https://images.cdn1.buscalibre.com/fit-in/360x360/68/58/68589f5a71773de391589feac2fc38e4.jpg",
      disponibilidad: true,
      categoria: "Novela",
    },
    {
      id: 9,
      nombre: "El Principito",
      descripcion: "Autor: Saint-Exupéry",
      precio: 56000,
      imagen: "https://image.cdn1.buscalibre.com/5b57fc1690f0b5295a8b4567.__RS360x360__.jpg",
      disponibilidad: true,
      categoria: "Ciencia Ficcion",
    },
    {
      id: 10,
      nombre: "Diario de Ana Frank",
      descripcion: "Autor: Ana Frank",
      precio: 34000,
      imagen: "https://images.cdn2.buscalibre.com/fit-in/360x360/6a/ca/6acabcfa8d03abc2b853155997d4b21d.jpg",
      disponibilidad: true,
      categoria: "Autobiografia",
    },
    {
      id: 11,
      nombre: "Las aventuras de Sherlock Holmes",
      descripcion: "Autor: Arthur Conan Doyle",
      precio: 54000,
      imagen: "https://images.cdn1.buscalibre.com/fit-in/360x360/07/c8/07c8ab4dfef3c9dcd62c9685707492b3.jpg",
      disponibilidad: true,
      categoria: "Ciencia Ficcion",
    },

  ]
  constructor(private carritoService: CarritoService, private favoritosService: FavoritosService) { }
  //Metodo para agregar un producto

  agregar(producto: Producto) {
    this.carritoService.agregarAlCarrito(producto)
    alert("Producto agregado al carrito")
  }
  agregarFav(producto: Producto) {
    this.favoritosService.agregarAlFavorito(producto)
    alert("Producto agregado a favoritos")
  }


  searchTerm:string = "";

  selectedCategory: string = "";

  minprecio: number | null = null;
  maxprecio: number | null = null;

  get categories(): string[]{
    return [...new Set(this.Productos.map(p=>p.categoria))]
  }

  onSearch(event:Event):void{
    event.preventDefault();
  }

  resetFilters():void{
    this.searchTerm=""
    this.selectedCategory= ""
    this.minprecio = null
    this.maxprecio = null
  }

  get filteredProducts():Producto[]{
    return this.Productos.filter(p =>
    (this.searchTerm === "" || p.nombre.toLowerCase().includes(this.searchTerm.toLowerCase())) &&
    (this.selectedCategory==="" || p.categoria===this.selectedCategory) &&
    (this.minprecio === null || p.precio>=this.minprecio) &&
    (this.maxprecio === null || p.precio<=this.maxprecio)
    )
  }
}

