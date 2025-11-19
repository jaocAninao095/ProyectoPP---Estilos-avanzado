export interface Oferta{
    id: number;
    nombre: string;
    descripcion:string;
    precioAnterior: number;
    precio: number;
    imagen: string;
    disponibilidad: boolean;
    cantidad?: number;
    categoria: string;
}