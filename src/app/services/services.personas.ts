import { Injectable } from "@angular/core";
import { Persona } from "../models/persona";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "../../environments/environment.development";
@Injectable()
export class ServicePersonas {
    //Para poder realizar peticiones, necesitamos el objeto HttpClient
    //Dicho objeto debemos inyectarlo en las clases que utilicemos con APIS
    constructor(private _http: HttpClient) { }

    getPersonas(): Observable<any> {
        let request = "api/personas"
        return this._http.get(environment.urlAPiPersonas + request)
    }

    getPersonasPromise(): Promise<any> {
        let request = "api/Personas"
        let promise = new Promise((resolve) => {
            this._http.get(environment.urlAPiPersonas + request).subscribe(response => {
                resolve(response)
            })
        })
        return promise
    }
}