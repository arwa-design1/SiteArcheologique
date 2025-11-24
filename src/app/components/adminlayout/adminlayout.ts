import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-adminlayout',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './adminlayout.html',
  styleUrl: './adminlayout.css',
})
export class Adminlayout {
private readonly authService:AuthService=inject(AuthService);
  private readonly router: Router = inject(Router);

  logout() {
    this.authService.logout();
        this.router.navigate(['/admin/login']); 

  }

}
