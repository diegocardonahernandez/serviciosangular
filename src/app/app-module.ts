import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';
import { ServicePersonas } from './services/services.personas';
import { PersonasapiComponent } from './components/personasapi-component/personasapi-component';
import { Personasstandalone } from './components/personasstandalone/personasstandalone';

@NgModule({
  declarations: [
    App,
    PersonasapiComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    Personasstandalone
  ],
  providers: [
    ServicePersonas,
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
