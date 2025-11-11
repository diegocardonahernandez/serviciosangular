import { Coche } from "../models/coche";
import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment.development";
import { Observable } from "rxjs";

@Injectable()

export class ServicesCoches {
    constructor(private _http: HttpClient) { }

    getCocheshttp(): Observable<Array<Coche>> {
        let request = "webresources/coches"
        let url = environment.urlApicoches + request
        return this._http.get<Array<Coche>>(url)
    }

    getCochesPromise(): Promise<Array<Coche>> {
        let request = "webresources/coches";
        let url = environment + request;
        let promise = new Promise<Array<Coche>>((resolve) => {
            fetch(url)
                .then(response => response.json())
                .then((coches: Array<Coche>) => resolve(coches))
        })

        return promise
    }

    getCoches(): Promise<Array<Coche>> {
        let request = "webresources/coches";
        let url = environment + request;
        const coches = fetch(url).then(response => response.json())
        return coches
    }

}