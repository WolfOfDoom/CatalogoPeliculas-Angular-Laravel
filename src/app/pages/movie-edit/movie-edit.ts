import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    ReactiveFormsModule, FormBuilder, Validators,
    FormGroup, NonNullableFormBuilder
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MoviesService } from '../../services/movies.service';
import { finalize } from 'rxjs/operators';

@Component({
    selector: 'app-movie-edit',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './movie-edit.html'
})
export class MovieEditComponent implements OnInit {
    id!: number;
    loading = true;
    saving = false;
    error = '';

    // 👇 Declarar solo el tipo, sin usar fb aquí
    form!: FormGroup;

    constructor(
        private fb: FormBuilder,
        private route: ActivatedRoute,
        private svc: MoviesService,
        private router: Router
    ) {
        // 👇 Construir el form dentro del constructor (fb ya existe)
        this.form = this.fb.group({
            title: ['', [Validators.required, Validators.maxLength(255)]],
            synopsis: ['', [Validators.required]],
            year: [2000, [Validators.required, Validators.min(1888), Validators.max(2100)]],
            cover: ['', [Validators.required]],
        });
    }

    ngOnInit(): void {
        this.id = Number(this.route.snapshot.paramMap.get('id'));
        this.svc.getMovie(this.id)
            .pipe(finalize(() => this.loading = false))
            .subscribe({
                next: (m) => this.form.patchValue(m),
                error: (e) => { console.error(e); this.error = 'No se pudo cargar la película.'; }
            });
    }

    submit() {
        if (this.form.invalid) { this.form.markAllAsTouched(); return; }
        this.saving = true; this.error = '';
        this.svc.update(this.id, this.form.value as any).subscribe({
            next: () => this.router.navigate(['/movies']),
            error: (e) => { console.error(e); this.error = 'No se pudo actualizar.'; this.saving = false; }
        });
    }
}