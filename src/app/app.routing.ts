import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { MenuplantillasComponent } from "./components/menuplantillas-component/menuplantillas-component";
import { PlantillafuncionsimpleComponent } from "./components/plantillafuncionsimple-component/plantillafuncionsimple-component";
import { PlantillafuncionmultipleComponent } from "./components/plantillafuncionmultiple-component/plantillafuncionmultiple-component";

const appRoutes: Routes = [
    { path: "", component: MenuplantillasComponent },
    { path: "funcionesplantillas", component: PlantillafuncionsimpleComponent },
    { path: "funcionesplantillasmultiples", component: PlantillafuncionmultipleComponent }
]

export const appRoutingProvider: any[] = []
export const routing: ModuleWithProviders<any> =
    RouterModule.forRoot(appRoutes);