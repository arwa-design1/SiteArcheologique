import { Component, inject, signal } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SiteArcheologique } from '../../models/site-archeologique';
import { SiteService } from '../../services/site-service';

@Component({
  selector: 'app-admin-patrimoineform',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './admin-patrimoineform.html',
  styleUrl: './admin-patrimoineform.css',
})
export class AdminPatrimoineform {
  form!: FormGroup;
  isEdit = signal(false);
  siteId: string | null = null;


  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly siteService = inject(SiteService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [{ value: '', disabled: true }],
      nom: ['', [Validators.required, Validators.minLength(3)]],
      localisation: ['', Validators.required],
      photo: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(https?:\/\/|images\/).+/)
        ]
      ],
      coordonnees: this.fb.group({
        lat: [0, [Validators.required]],
        lng: [0, [Validators.required]]
      }),
      ouvert: [true],
      dateDecouverte: ['', Validators.required],
      prixEntree: [0, [Validators.required, Validators.min(0)]],
      description: ['', Validators.required],
      comments: this.fb.array([])
    });

    const id = this.route.snapshot.paramMap.get('id');
    this.siteId = id;
    if (id && id !== 'new') {
      this.isEdit.set(true);
      this.siteService.getSiteById(id).subscribe(s => this.loadToForm(s));
    }
    // this.updateCommentArray();

  }
  public get commentArray() {
    return (this.form.get('comments') as FormArray).controls;
  }


  // updateCommentArray() {
  //   this.commentArray = this.comments.controls;
  // }

  addCommentToForm(c?: any) {
    const grp = this.fb.group({
      nom: [c?.nom || '', Validators.required],
      message: [c?.message || '', Validators.required],
      date: [c?.date || new Date().toISOString(), Validators.required],
      note: [c?.note ?? 0, [Validators.required, Validators.min(0), Validators.max(5)]]
    });
    (this.form.get('comments') as FormArray).push(grp);
    // this.updateCommentArray();   // ← keep array updated

  }

  removeComment(i: number) {
    (this.form.get('comments') as FormArray).removeAt(i);
    // this.updateCommentArray();   // ← keep array updated

  }

  loadToForm(s: SiteArcheologique) {
    this.form.patchValue({
      id: s.id,
      nom: s.nom,
      localisation: s.localisation,
      photo: s.photo,
      coordonnees: { lat: s.coordonnees.lat, lng: s.coordonnees.lng },
      ouvert: s.ouvert,
      dateDecouverte: s.dateDecouverte,
      prixEntree: s.prixEntree,
      description: s.description
    });
    if (s.comments?.length) {
      s.comments.forEach(c => this.addCommentToForm(c));
    }
    // this.updateCommentArray();  // IMPORTANT

  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const siteSelected: Partial<SiteArcheologique> = {
      nom: this.form.get('nom')!.value,
      localisation: this.form.get('localisation')!.value,
      photo: this.form.get('photo')!.value,
      coordonnees: this.form.get('coordonnees')!.value,
      ouvert: this.form.get('ouvert')!.value,
      dateDecouverte: this.form.get('dateDecouverte')!.value,
      prixEntree: this.form.get('prixEntree')!.value,
      description: this.form.get('description')!.value,
      comments: (this.form.get('comments') as FormArray).value
    };

    if (this.isEdit() && this.siteId) {
      const siteSelectedWithId: Partial<SiteArcheologique> & { id: string } = {
        id: this.siteId!,
        ...siteSelected
      };
      this.siteService.update(siteSelectedWithId).subscribe(() => {
        this.router.navigate(['/admin/sites']);
      });
    } else {
      this.siteService.create(siteSelected as Omit<SiteArcheologique, 'id'>).subscribe(() => {
        this.router.navigate(['/admin/sites']);
      });
    }
  }
}