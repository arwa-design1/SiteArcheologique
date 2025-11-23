import { Routes } from '@angular/router';
import { Public } from './components/public/public/public';
import { PatrimoineDetail } from './components/public/patrimoine-detail/patrimoine-detail';
import { PatrimoineList } from './components/public/patrimoine-list/patrimoine-list';

export const routes: Routes = [
    
  {
    path: "",
    title: "Front Office",
    component: Public,
    children: [
      // HOME PAGE ⇒ LIST
      { path: "patrimoines", title: "Liste Patrimoines", component: PatrimoineList },

      // DETAIL PAGE
      { path: "patrimoines/:id", title: "Détail Patrimoine", component: PatrimoineDetail },

      // FUTURE PAGES
      // { path: "recherche", title: "Recherche", component: RechercheComponent },
      // { path: "info", title: "À Propos", component: AboutComponent },

      // DEFAULT → HOME PAGE
      { path: "", redirectTo: "patrimoines", pathMatch: "full" }
    ]}


];
