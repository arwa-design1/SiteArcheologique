import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { map, Observable, of, switchMap } from 'rxjs';
import { Admin } from '../models/admin';
  const URL_ADMIN = 'http://localhost:3000/admin';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

   login(login: string, password: string): Observable<boolean> {
  return this.http.get<Admin[]>(URL_ADMIN).pipe(
    map(admins => {
      const admin = admins.find(a => a.login === login && a.password === password);
      if (admin) localStorage.setItem('isLogged', 'true');
      return !!admin;
    })
  );
}

 
  logout() {
    localStorage.removeItem('isLogged');
    this.router.navigate(['/admin/login']);
  }

  
  isLogged(): boolean {
    return localStorage.getItem('isLogged') === 'true';
  }

  changePassword(current: string, newPwd: string): Observable<boolean> {
  return this.http.get<Admin[]>(URL_ADMIN).pipe(
    switchMap(admins => {
      const storedLogin = localStorage.getItem('adminLogin'); 

      const admin = admins.find(a => a.password === current  && a.login === storedLogin);
      if (!admin) return of(false);

      return this.http.patch(`${URL_ADMIN}/${admin.id}`, { password: newPwd }).pipe(
        map(() => true)
      );
    })
  );
}


}
