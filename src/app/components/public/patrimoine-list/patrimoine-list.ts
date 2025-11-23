import { Component, inject, OnInit, signal } from '@angular/core';
import { SiteService } from '../../../services/site-service';
import { Router } from '@angular/router';
import { SiteArcheologique } from '../../../models/site-archeologique';
import { PatrimoineItem } from '../patrimoine-item/patrimoine-item';

@Component({
  selector: 'app-patrimoine-list',
  imports: [PatrimoineItem],
  templateUrl: './patrimoine-list.html',
  styleUrl: './patrimoine-list.css',
})
export class PatrimoineList implements OnInit {
  private readonly siteService:SiteService=inject(SiteService);
  private readonly router:Router=inject(Router);
  sites=signal<SiteArcheologique[]>([]);
  ngOnInit(): void {
    this.siteService.getSites().subscribe(
      data=>{
        this.sites.set(data);
      }
    )
  }
  
  

}
