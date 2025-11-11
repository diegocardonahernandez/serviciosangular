import { Component, OnInit } from '@angular/core';
import { ServicesCoches } from '../../services/services.coches';
import { Coche } from '../../models/coche';

@Component({
  selector: 'app-coches-component',
  standalone: true,
  templateUrl: './coches-component.html',
  styleUrl: './coches-component.css',
  providers: [ServicesCoches]
})
export class CochesComponent implements OnInit{

  public coches!: Array<Coche>

  constructor(private _service: ServicesCoches){}

  ngOnInit(): void {
    
    this._service.getCocheshttp().subscribe(response=>{
      this.coches = response
    })
    
    // this._service.getCochesPromise().then(response=>{
    //   this.coches = response
    //   console.log(this.coches)
    // })

  }


}
