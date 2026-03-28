import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApodService } from '../../services/apod.service';
import { Apod } from '../../model/apod.model';

@Component({
  selector: 'app-apod-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './apod-detail.html',
  styleUrl: './apod-detail.css'
})
export class ApodDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly apodService = inject(ApodService);

  apod?: Apod;
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    const date = this.route.snapshot.paramMap.get('date');

    if (!date) {
      this.errorMessage = 'No se recibió la fecha de la APOD.';
      return;
    }

    this.loading = true;

    this.apodService.getApodByDate(date).subscribe({
      next: (response) => {
        this.apod = response;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible cargar el detalle de la APOD.';
        this.loading = false;
      }
    });
  }

  getPreviewUrl(): string {
    if (!this.apod) {
      return '';
    }

    if (this.apod.media_type === 'video' && this.apod.thumbnail_url) {
      return this.apod.thumbnail_url;
    }

    return this.apod.url;
  }
}