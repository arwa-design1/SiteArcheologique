import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SiteArcheologique } from '../models/site-archeologique';

const URL="http://localhost:3000/sitesArcheologiques";
@Injectable({
  providedIn: 'root',
})
export class SiteService {
  private readonly http:HttpClient=inject(HttpClient);
  public getSites():Observable<SiteArcheologique[]>{
    return this.http.get<SiteArcheologique[]>(URL);
  }
  public getSiteById(id:string):Observable<SiteArcheologique>{
    return this.http.get<SiteArcheologique>(`${URL}/${id}`);
  }
  
  
}
