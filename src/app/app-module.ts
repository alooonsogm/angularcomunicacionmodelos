import { routing, appRoutingProvider } from './app.routing';
import { FormsModule } from '@angular/forms';

import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { ListaProductosComponent } from './components/lista.productos.component/lista.productos.component';
import { MenuComponent } from './components/menu.component/menu.component';
import { HomeComponent } from './components/home.component/home.component';
import { HijococheComponent } from './components/hijocoche.component/hijocoche.component';
import { PadrecochesComponent } from './components/padrecoches.component/padrecoches.component';
import { PadredeportesComponent } from './components/padredeportes.component/padredeportes.component';
import { HijodeporteComponent } from './components/hijodeporte.component/hijodeporte.component';
import { LibreriaComponent } from './components/libreria.component/libreria.component';
import { ComicComponent } from './components/comic.component/comic.component';

import { ServiceComics } from './services/service.comics';

@NgModule({
  declarations: [
    App,
    ListaProductosComponent,
    MenuComponent,
    HomeComponent,
    HijococheComponent,
    PadrecochesComponent,
    PadredeportesComponent,
    HijodeporteComponent,
    LibreriaComponent,
    ComicComponent
  ],
  imports: [
    BrowserModule,
    routing,
    FormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    appRoutingProvider,
    ServiceComics
  ],
  bootstrap: [App]
})
export class AppModule { }
