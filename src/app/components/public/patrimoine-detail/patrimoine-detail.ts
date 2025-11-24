import { AfterViewInit, Component, effect, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SiteService } from '../../../services/site-service';
import { SiteArcheologique } from '../../../models/site-archeologique';
import { DatePipe } from '@angular/common';
import { Commentaire } from '../../../models/commentaire';

import { FormArray, FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StarsPipe } from '../../../pipes/stars-pipe';
import * as L from 'leaflet';


@Component({
  selector: 'app-patrimoine-detail',
  imports: [DatePipe, ReactiveFormsModule, StarsPipe],
  templateUrl: './patrimoine-detail.html',
  styleUrl: './patrimoine-detail.css',
})
export class PatrimoineDetail {

  private readonly route = inject(ActivatedRoute);
  private readonly siteService: SiteService = inject(SiteService);
  private readonly fb: FormBuilder = inject(FormBuilder);
  site = signal<SiteArcheologique | null>(null);

  commentForm = this.fb.group({
    nom: ['', Validators.required],
    message: ['', Validators.required],
    note: [0, Validators.required],
    commentsArray: this.fb.array([
      this.fb.control('')
    ])
  });
  map!: L.Map;


  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.siteService.getSiteById(id).subscribe(data => {
      this.site.set(data);
      setTimeout(() => this.initMap(data.coordonnees.lat, data.coordonnees.lng), 0);


    });

  }
  initMap(lat: number, lng: number) { 
    if (this.map) this.map.remove(); 
    this.map = L.map('map').setView([lat, lng], 13); 
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '' }).addTo(this.map); 
    L.marker([lat, lng]).addTo(this.map); 
}



  public get comments(): FormControl[] {
    return this.commentsArray.controls as FormControl[];
  }

  public get commentsArray(): FormArray {
    return this.commentForm.get('commentsArray') as FormArray;
  }
  public addcommentsArray() {
    this.commentsArray.push(this.fb.control(''));
  }
  public setRating(stars: number) {
    this.commentForm.patchValue({ note: stars });
  }

  public submitComment() {
    if (this.commentForm.invalid || !this.site()) return;

    const newComment: Commentaire = {
      nom: this.commentForm.value.nom!,
      message: this.commentForm.value.message!,
      note: this.commentForm.value.note!,
      date: new Date(),
      commentsArray: this.commentsArray.value

    };

    this.siteService.addComment(this.site()!, newComment).subscribe(updatedSite => {
      this.site.set(updatedSite);
      this.commentForm.reset({ note: 0 });
    });
  }



}
