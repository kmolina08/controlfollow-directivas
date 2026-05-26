import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Productos{
id:number;
nombre:string;
precio:number;
}

const producto:Productos[]=[
  { id:1, nombre:'teclado', precio:1200 },
 { id:2, nombre:'tele', precio:5800 },
 { id:3, nombre:'computadora', precio:9500 },
 {id:4, nombre: 'equipo',precio:6600},
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 usuarioLogueado:boolean= true;
 
 cerrarsesion():void{
    this.usuarioLogueado=false;
 }
iniciarsesion():void{
  this.usuarioLogueado=true;
}

}
