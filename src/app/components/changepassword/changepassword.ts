import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-changepassword',
  imports: [ReactiveFormsModule],
  templateUrl: './changepassword.html',
  styleUrl: './changepassword.css',
})
export class Changepassword {
private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  error = signal('');

  form = this.fb.group({
    current: ['', Validators.required],
    newPwd: ['', Validators.required],
    confirm: ['', Validators.required]
  });

  submit() {
    if (this.form.invalid) { 
            this.error.set('Veuillez remplir tous les champs');
            return; }
    const { current, newPwd, confirm } = this.form.value;
    if (newPwd !== confirm) { this.error.set('Les mots de passe ne correspondent pas'); return; }
    this.auth.changePassword(current!, newPwd!).subscribe(ok => {
      if (ok) { this.router.navigate(['/admin/login']); }
      else this.error.set('Mot de passe actuel incorrect');
    });
  }
}
