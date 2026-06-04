import { Component } from "@angular/core";
import { Producto } from "../../../nodes/productos";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-productos",
  imports: [CommonModule],
  templateUrl: "./productos.html",
  styleUrl: "./productos.css",
})
export class Productos {
  Productos: Producto [] = [
   { id: 1,
    nombre: 'mates',
    precio: 1000,
    categoria: 'Los mates de cuero se destacan por su durabilidad y estética artesanal, ya que el cuero aporta resistencia y un acabado elegante. ',
    disponibilidad: true,
    imagen: "assets/mate1.webp"
  },
{ id: 2,
    nombre: 'termos',
    precio: 1000,
    categoria: 'Los termos de acero inoxidable destacan por su doble pared con aislamiento al vacío, lo que minimiza la transferencia de calor y permite conservar la temperatura de las bebidas por más tiempo, manteniendo el calor hasta 12 horas y el frío hasta 24 horas en algunos modelos.',
    disponibilidad: true,
    imagen: "assets/termorosa.webp"
  },
  { id: 3,
    nombre: 'bombilla',
    precio: 1000,
    categoria: 'matero',
    disponibilidad: true,
    imagen: "assets/bombilla.jpg"
  },
  { id: 4,
    nombre: 'yerba',
    precio: 1000,
    categoria: 'yerba',
    disponibilidad: true,
    imagen: "assets/yerbabaldo.webp"
  },
  { id: 5,
    nombre: 'yerberos',
    precio: 1000,
    categoria: 'matero',
    disponibilidad: true,
    imagen: "assets/yerbero.webp"
  },
  { id: 6,
    nombre: 'equipo matero',
    precio: 1000,
    categoria: 'matero',
    disponibilidad: true,
    imagen: "assets/matero.webp"
  },

  ]
}
