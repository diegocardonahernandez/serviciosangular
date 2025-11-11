import { Injectable } from "@angular/core";
import { Plantilla } from "../models/plantilla";
import { Observable } from "rxjs";
import { environment } from "../../environments/environment.development";
import { HttpClient, httpResource } from "@angular/common/http";

@Injectable()

export class ServicepPlantillas {

    constructor(private _http: HttpClient) {}

    getPLntillasFunciones(funciones: Array<string>): Observable<Array<Plantilla>>{
        let datos =  ""
        for (var funcion of funciones){
            datos += "funcion=" + funcion +"&"
        }
        datos = datos.substring(0,datos.length -1)
        let url = (environment.urlPlantillas+"api/Plantilla/PlantillaFunciones?"+datos)
        return this._http.get<Array<Plantilla>>(url)
    }

    getFunciones(): Observable<Array<string>> {
        let url = (environment.urlPlantillas + "api/Plantilla/Funciones")
        return this._http.get<Array<string>>(url)
    }

    gerPlantillaFuncion(funcion: string): Observable<Array<Plantilla>>{
        let url = (environment.urlPlantillas + "api/Plantilla/PLantillaFuncion/"+funcion)
        return this._http.get<Array<Plantilla>>(url)
    }
    
}