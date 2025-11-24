import { Routes } from '@angular/router';
import { Public } from './components/public/public/public';
import { PatrimoineDetail } from './components/public/patrimoine-detail/patrimoine-detail';
import { PatrimoineList } from './components/public/patrimoine-list/patrimoine-list';
import { About } from './components/public/about/about';
import { Admin } from './components/admin/admin';
import { Changepassword } from './components/changepassword/changepassword';
import { AdminPatrimoineform } from './components/admin-patrimoineform/admin-patrimoineform';
import { AdminPatrimoinelist } from './components/admin-patrimoinelist/admin-patrimoinelist';
import { Dashboard } from './components/dashboard/dashboard';
import { authGuard } from './guards/auth-guard';
import { Adminlayout } from './components/adminlayout/adminlayout';

export const routes: Routes = [
    
  {
    path: "",
    title: "Front Office",
    component: Public,
    children: [
      { path: "patrimoines", title: "Liste Patrimoines", component: PatrimoineList },
      { path: "patrimoines/:id", title: "Détail Patrimoine", component: PatrimoineDetail },
      { path: "info", component: About },
      { path: "", redirectTo: "patrimoines", pathMatch: "full" },
    ]},
    { path: 'admin/login', component: Admin },

       { path: 'admin',
    component: Adminlayout,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'sites', component: AdminPatrimoinelist},
      { path: 'sites/new', component: AdminPatrimoineform },
      { path: 'sites/:id/edit', component: AdminPatrimoineform },
      { path: 'change-password', component: Changepassword }
    ]},

  ]
  
  
  


