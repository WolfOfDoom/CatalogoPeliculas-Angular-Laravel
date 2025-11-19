import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    ReactiveFormsModule, FormBuilder, Validators,
    FormGroup, NonNullableFormBuilder
} from '@angular/forms'; import { Router, RouterModule } from '@angular/router';
import { MoviesService } from '../../services/movies.service';

@Component({
    selector: 'app-movie-new',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './movie-new.html'
})
export class MovieNewComponent {
    saving = false;
    error = '';

    // 👇 Solo tipo; se construye en el constructor
    form!: FormGroup;

    constructor(private fb: FormBuilder, private svc: MoviesService, private router: Router) {
        this.form = this.fb.group({
            title: ['', [Validators.required, Validators.maxLength(255)]],
            synopsis: ['', [Validators.required]],
            year: [2000, [Validators.required, Validators.min(1888), Validators.max(2100)]],
            cover: ['', [Validators.required]],
        });
    }

    submit() {
        if (this.form.invalid) { this.form.markAllAsTouched(); return; }
        this.saving = true; this.error = '';
        this.svc.create(this.form.value as any).subscribe({
            next: () => this.router.navigate(['/movies']),
            error: (e) => { console.error(e); this.error = 'No se pudo crear la película.'; this.saving = false; }
        });
    }
}