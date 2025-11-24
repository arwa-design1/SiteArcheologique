import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SiteService } from '../../services/site-service';
import { SiteArcheologique } from '../../models/site-archeologique';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-patrimoinelist',
  imports: [FormsModule,CommonModule],
  templateUrl: './admin-patrimoinelist.html',
  styleUrl: './admin-patrimoinelist.css',
})
export class AdminPatrimoinelist {
  sites = signal<SiteArcheologique[]>([]);
searchTerm = '';

  private readonly siteService: SiteService = inject(SiteService);
  private readonly router: Router = inject(Router);

  ngOnInit() {
    this.load();
  }

 public load() {
  this.searchTerm = '';
  this.siteService.getSites().subscribe(sites => {
    this.sites.set([...sites]); 
  });
}


 public edit(site: SiteArcheologique) {
    this.router.navigate(['/admin/sites', site.id, 'edit']);
  }

 public  delete(site: SiteArcheologique) {
    const ok = confirm(`Voulez-vous vraiment supprimer "${site.nom}" ?`);
    if (!ok) return;
    this.siteService.delete(site.id).subscribe(() => this.load());
  }

  public newSite() {
    this.router.navigate(['/admin/sites', 'new']);
  }
public search() {
  if (!this.searchTerm.trim()) {
    this.load();
    return;
  }

  console.log('Searching for:', this.searchTerm);
  this.siteService.search(this.searchTerm).subscribe({
    next: data => {
      console.log('Search results:', data);
      this.sites.set([...data]);
    },
    error: err => console.error(err)
  });
}
toggleFeatured(site: SiteArcheologique) {
  site.featured = !site.featured;
  this.siteService.update({ id: site.id, featured: site.featured }).subscribe();
}
}

