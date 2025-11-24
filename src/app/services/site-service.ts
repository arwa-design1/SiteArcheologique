import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { SiteArcheologique } from '../models/site-archeologique';
import { Commentaire } from '../models/commentaire';

const URL="http://localhost:3000/sitesArcheologiques";
@Injectable({
  providedIn: 'root',
})
export class SiteService {
  private readonly http:HttpClient=inject(HttpClient);
  public getSites():Observable<SiteArcheologique[]>{
    return this.http.get<SiteArcheologique[]>(URL).pipe(
        map(sites =>
        sites.map(s => ({
          ...s,
          dateDecouverte: new Date(s.dateDecouverte)  
        }))
      )
    );
  }
  public getSiteById(id:string):Observable<SiteArcheologique>{
    return this.http.get<SiteArcheologique>(`${URL}/${id}`).pipe(
      map(site => ({
        ...site,
        dateDecouverte: new Date(site.dateDecouverte)  
      }))
    );
  }
   public addComment(site: SiteArcheologique, comment: Commentaire): Observable<SiteArcheologique> {
    const updated = {
      ...site,
      comments: [...site.comments, comment]
    };
    return this.http.put<SiteArcheologique>(`${URL}/${site.id}`, updated);
  }
  public create(site: Omit<SiteArcheologique, 'id'>): Observable<SiteArcheologique> {
    return this.http.post<SiteArcheologique>(URL, site);
  }
 public update(site: Partial<SiteArcheologique> & { id: string }): Observable<SiteArcheologique> {
  return this.http.patch<SiteArcheologique>(`${URL}/${site.id}`, site);
}



  public delete(id: string): Observable<void> {
    return this.http.delete<void>(`${URL}/${id}`);
  }
  public search(term: string): Observable<SiteArcheologique[]> {
  const lowerTerm = term.toLowerCase();
  return this.http.get<SiteArcheologique[]>(URL).pipe(
    map(sites =>
      sites
        .filter(s =>
          s.nom.toLowerCase().includes(lowerTerm) ||
          s.localisation.toLowerCase().includes(lowerTerm)
        )
        .map(s => ({ ...s, dateDecouverte: new Date(s.dateDecouverte) }))
    )
  );
}


  
}
