import { Component, inject, OnInit, signal } from '@angular/core';
import { SiteService } from '../../../services/site-service';
import { SiteArcheologique } from '../../../models/site-archeologique';
import { PatrimoineItem } from '../patrimoine-item/patrimoine-item';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-patrimoine-list',
  imports: [PatrimoineItem,ReactiveFormsModule],
  templateUrl: './patrimoine-list.html',
  styleUrl: './patrimoine-list.css',
})
export class PatrimoineList implements OnInit {
  private readonly siteService:SiteService=inject(SiteService);
    private fb:FormBuilder = inject(FormBuilder);

  sites=signal<SiteArcheologique[]>([]);
  selectedSites=signal<SiteArcheologique[]>([]);

  searchForm = this.fb.group({
    nom: [''],
    prixMax: ['']
  });

  

  ngOnInit(): void {
    this.siteService.getSites().subscribe(
      data=>{
        this.sites.set(data);
        this.selectedSites.set(data);

      }
    );
  
  this.searchForm.valueChanges.pipe(debounceTime(200)).subscribe(vals => {
      this.applyFilter(vals);
    });
  }

   
  

   public applyFilter(vals: any) {
    const name = (vals.nom || '').toLowerCase().trim();
    const prix = vals.prixMax ? Number(vals.prixMax) : null;

    let filtered = this.selectedSites() || [];

    if (name) {
      filtered = filtered.filter(s => s.nom.toLowerCase().includes(name));
    }
    if (prix != null && !isNaN(prix)) {
      filtered = filtered.filter(s => s.prixEntree <= prix);
    }
    
    this.sites.set(filtered);
  }

 

}
