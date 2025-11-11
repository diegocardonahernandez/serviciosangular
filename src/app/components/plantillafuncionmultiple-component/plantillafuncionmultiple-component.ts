import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServicepPlantillas } from '../../services/service.plantillas';
import { Plantilla } from '../../models/plantilla';

@Component({
  selector: 'app-plantillafuncionmultiple-component',
  standalone: false,
  templateUrl: './plantillafuncionmultiple-component.html',
  styleUrl: './plantillafuncionmultiple-component.css',
  providers: [ServicepPlantillas]
})
export class PlantillafuncionmultipleComponent {
  public funciones!: Array<string>
  public functionsSelected!: Array<string>
  public plantillas!: Array<Plantilla>

  constructor(private _service: ServicepPlantillas, private _router: Router) {
    this.plantillas = []
  }

  ngOnInit(): void {
    this._service.getFunciones().subscribe(response => {
      this.funciones = response
    })
  }

  backToHome(): void {
    this._router.navigate(["/"])
  }

  mostarPlanyilla(): any {
    let aux = new Array<string>()
    for(let op of this.functionsSelected){
      aux.push(op)
    }
    this._service.getPLntillasFunciones(aux).subscribe(response=>{
      this.plantillas = response
    })
  }
}
