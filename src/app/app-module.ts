import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { ServicePersonas } from './services/services.personas';
import { PersonasapiComponent } from './components/personasapi-component/personasapi-component';
import { Personasstandalone } from './components/personasstandalone/personasstandalone';
import { CochesComponent } from './components/coches-component/coches-component';
import { PlantillafuncionsimpleComponent } from './components/plantillafuncionsimple-component/plantillafuncionsimple-component';
import { MenuplantillasComponent } from './components/menuplantillas-component/menuplantillas-component';
import { appRoutingProvider, routing } from './app.routing';
import { PlantillafuncionmultipleComponent } from './components/plantillafuncionmultiple-component/plantillafuncionmultiple-component';

@NgModule({
  declarations: [
    App,
    PersonasapiComponent,
    PlantillafuncionsimpleComponent,
    MenuplantillasComponent,
    PlantillafuncionmultipleComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    Personasstandalone,
    CochesComponent,
    routing,
    FormsModule
  ],
  providers: [
    ServicePersonas,
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    appRoutingProvider
  ],
  bootstrap: [App]
})
export class AppModule { }
