import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { ListaProductosComponent } from "./components/lista.productos.component/lista.productos.component";
import { HomeComponent } from "./components/home.component/home.component";
import { PadrecochesComponent } from "./components/padrecoches.component/padrecoches.component";
import { PadredeportesComponent } from "./components/padredeportes.component/padredeportes.component";
import { LibreriaComponent } from "./components/libreria.component/libreria.component";

const appRoutes: Routes = [
    { path: "", component: HomeComponent },
    { path: "productos", component: ListaProductosComponent },
    { path: "coches", component: PadrecochesComponent },
    { path: "deportes", component: PadredeportesComponent },
    { path: "comics", component: LibreriaComponent },
]

export const appRoutingProvider: any[] = [];
export const routing: ModuleWithProviders<any> = RouterModule.forRoot(appRoutes);