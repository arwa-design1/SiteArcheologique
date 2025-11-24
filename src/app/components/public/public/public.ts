import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-public',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './public.html',
  styleUrl: './public.css',
})
export class Public {
  private readonly router: Router = inject(Router);

  goToAdmin() {
    this.router.navigate(['/admin/login']);
  }
}
