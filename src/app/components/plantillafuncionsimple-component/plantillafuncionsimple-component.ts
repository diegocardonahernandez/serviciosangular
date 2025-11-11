import { Component,OnInit } from '@angular/core';
import { ServicepPlantillas } from '../../services/service.plantillas';
import { Plantilla } from '../../models/plantilla';
import { Router } from '@angular/router';

@Component({
  selector: 'app-plantillafuncionsimple-component',
  standalone: false,
  templateUrl: './plantillafuncionsimple-component.html',
  styleUrl: './plantillafuncionsimple-component.css',
  providers: [ServicepPlantillas]
})
export class PlantillafuncionsimpleComponent implements OnInit {

  public funciones!: Array<string>
  public currentFunction!: string
  public plantillaFuncion!: Array<Plantilla>

  constructor(private _service: ServicepPlantillas, private _router: Router) {
    this.plantillaFuncion = []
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
    this._service.gerPlantillaFuncion(this.currentFunction).subscribe(response => {
      this.plantillaFuncion = response
    })
  }

}
