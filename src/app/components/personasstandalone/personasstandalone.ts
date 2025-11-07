import { Component, OnInit } from '@angular/core';
import { Persona } from '../../models/persona';
import { ServicePersonas } from '../../services/services.personas';

@Component({
  selector: 'app-personasstandalone',
  standalone: true,
  templateUrl: './personasstandalone.html',
  styleUrl: './personasstandalone.css',
  providers: [ServicePersonas]
})
export class Personasstandalone implements OnInit {

  public personas!: Array<Persona>

  constructor(private _service: ServicePersonas) { }

  ngOnInit(): void {

    this._service.getPersonasPromise().then(response => {
      console.log("Leyendo información...")
      this.personas = response
    })

    // this._service.getPersonas().subscribe(reponse=>{
    //   console.log("Leyendo Datos...")
    //   this.personas = reponse
    // })
  }
}