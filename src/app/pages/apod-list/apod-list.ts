import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApodService } from '../../services/apod.service';
import { Apod } from '../../model/apod.model';

@Component({
  selector: 'app-apod-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './apod-list.html',
  styleUrl: './apod-list.css'
})
export class ApodList implements OnInit {
  private readonly apodService = inject(ApodService);

  apods: Apod[] = [];
  loading = false;
  errorMessage = '';

  date = '';
  startDate = '';
  endDate = '';
  count: number | null = 6;

  ngOnInit(): void {
    this.searchApods();
  }

  searchApods(): void {
    this.errorMessage = '';

    const hasSingleDate = !!this.date;
    const hasRange = !!this.startDate || !!this.endDate;
    const hasFullRange = !!this.startDate && !!this.endDate;
    const hasCount = this.count !== null && this.count !== undefined;

    if (hasSingleDate && (hasRange || hasCount)) {
      this.errorMessage = 'Si utiliza fecha única, no debe combinarla con rango de fechas ni con conteo.';
      return;
    }

    if (hasRange && !hasFullRange) {
      this.errorMessage = 'Para búsqueda por rango debe ingresar fecha inicial y fecha final.';
      return;
    }

    if (hasFullRange && hasCount) {
      this.errorMessage = 'No debe combinar rango de fechas con conteo.';
      return;
    }

    this.loading = true;

    const filters = {
      date: hasSingleDate ? this.date : undefined,
      start_date: hasFullRange ? this.startDate : undefined,
      end_date: hasFullRange ? this.endDate : undefined,
      count: !hasSingleDate && !hasFullRange ? (this.count ?? 6) : undefined,
      thumbs: true
    };

    this.apodService.getApods(filters).subscribe({
      next: (response) => {
        const normalized = Array.isArray(response) ? response : [response];
        this.apods = normalized.sort((a, b) => b.date.localeCompare(a.date));
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Ocurrió un error al consultar la API de la NASA.';
        this.loading = false;
      }
    });
  }

  clearFilters(): void {
    this.date = '';
    this.startDate = '';
    this.endDate = '';
    this.count = 6;
    this.searchApods();
  }

  getPreviewUrl(apod: Apod): string {
    if (apod.media_type === 'video' && apod.thumbnail_url) {
      return apod.thumbnail_url;
    }

    return apod.url;
  }
}