import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  error = signal('');
private readonly fb:FormBuilder=inject(FormBuilder);
private readonly authService:AuthService=inject(AuthService);
private readonly router:Router=inject(Router);

  loginForm = this.fb.group({
    login: ['', Validators.required],
    password: ['', Validators.required]
  });


  submit() {
    if (this.loginForm.invalid) {
      this.error.set('Veuillez remplir tous les champs.');
      return;
    }

    this.authService.login(this.loginForm.value.login!, this.loginForm.value.password!).subscribe(ok => {
      if (ok) {
          localStorage.setItem('adminLogin', this.loginForm.value.login!);

        this.router.navigate(['/admin/dashboard']);
      } else {
        this.error.set('Login ou mot de passe incorrect.');
      }
    });
  }

}
