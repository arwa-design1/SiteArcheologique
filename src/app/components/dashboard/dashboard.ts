import { Component, inject, OnInit } from '@angular/core';
import { SiteService } from '../../services/site-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
    private readonly siteService:SiteService=inject(SiteService);
  totalSites = 0;

  ngOnInit(): void {
 this.siteService.getSites().subscribe(data => {
      this.totalSites = data.length;
    });
  }  
}


