import { Component, Input } from '@angular/core';
import { SiteArcheologique } from '../../../models/site-archeologique';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patrimoine-item',
  imports: [RouterLink,CommonModule],
  templateUrl: './patrimoine-item.html',
  styleUrl: './patrimoine-item.css',
})
export class PatrimoineItem {
  @Input() data!:SiteArcheologique;


}
