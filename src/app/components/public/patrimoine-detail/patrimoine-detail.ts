import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SiteService } from '../../../services/site-service';
import { SiteArcheologique } from '../../../models/site-archeologique';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-patrimoine-detail',
  imports: [DatePipe],
  templateUrl: './patrimoine-detail.html',
  styleUrl: './patrimoine-detail.css',
})
export class PatrimoineDetail {
  private readonly  route = inject(ActivatedRoute);
  private readonly siteService:SiteService=inject(SiteService);

  site = signal<SiteArcheologique | null>(null);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id")!;
    this.siteService.getSiteById(id).subscribe(data => this.site.set(data));
  }

}
