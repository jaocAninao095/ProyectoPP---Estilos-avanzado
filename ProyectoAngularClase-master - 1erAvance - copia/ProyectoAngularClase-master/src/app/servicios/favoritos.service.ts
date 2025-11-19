import { Injectable } from '@angular/core';
import { Producto } from '../model/producto.model';
import { ProductosComponent } from '../pagina/productos/productos.component';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class FavoritosService {
    private favoritoSubject = new BehaviorSubject<{producto:Producto; cantidad:number}[]>([])
    favorito$=this.favoritoSubject.asObservable()
    
    agregarAlFavorito(producto:Producto){
      const productos= this.favoritoSubject.getValue();
      const encontrado = productos.find(p => p.producto.id === producto.id)
  
      if(encontrado){
        encontrado.cantidad++
      }else{
        this.favoritoSubject.next ([...productos, {producto,cantidad :1}])
  
  
      }
    }
    
    eliminarDelFavorito(productId: number){
      const productos = this.favoritoSubject.getValue().filter(p => p.producto.id !== productId)
      this.favoritoSubject.next(productos)
  
    }
    vaciarFavorito(){
      this.favoritoSubject.next([])
    }

  constructor() { }
}
