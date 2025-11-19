import { Routes } from '@angular/router';
import { HomeComponent } from './pagina/home/home.component';
import { FormcontactoComponent } from './pagina/formcontacto/formcontacto.component';
import { ProductosComponent } from './pagina/productos/productos.component';
import { CarritoComponent } from './pagina/carrito/carrito.component';
import { OfertasComponent } from './pagina/ofertas/ofertas.component';
import { QuienessomosComponent } from './pagina/quienessomos/quienessomos.component';
import { FavoritoComponent } from './pagina/favorito/favorito.component';
import { CompraComponent } from './pagina/compra/compra.component';
import { RegistroComponent } from './pagina/registro/registro.component';
import { IniciosesionComponent } from './pagina/iniciosesion/iniciosesion.component';
export const routes: Routes = [
    {path: "", redirectTo: "/inicio", pathMatch: "full"},
    {path: "inicio",component:HomeComponent},
    {path:"contacto",component:FormcontactoComponent},
    {path: "producto", component:ProductosComponent},
    {path: "carrito", component:CarritoComponent},
    {path:"ofertas",component:OfertasComponent},
    {path:"quienessomos",component:QuienessomosComponent},
    {path:"favorito",component:FavoritoComponent},
    {path: "compra", component:CompraComponent},
    {path: "registro", component:RegistroComponent},
    {path: "iniciosesion", component:IniciosesionComponent}
];
