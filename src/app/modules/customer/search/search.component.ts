import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SearchService } from '../../../core/services/search.service';
import { VendorService } from '../../../core/services/vendor.service';
import { RatingStarsComponent } from '../../../shared/components/rating-stars/rating-stars.component';
import { SkeletonLoaderComponent } from '../../../shared/components/skeleton-loader/skeleton-loader.component';
import { Vendor } from '../../../core/models';

const QUICK_ITEMS = [
  { name: 'Tomato', nameHindi: 'टमाटर', emoji: '🍅' },
  { name: 'Potato', nameHindi: 'आलू', emoji: '🥔' },
  { name: 'Onion', nameHindi: 'प्याज', emoji: '🧅' },
  { name: 'Spinach', nameHindi: 'पालक', emoji: '🥬' },
  { name: 'Carrot', nameHindi: 'गाजर', emoji: '🥕' },
  { name: 'Cauliflower', nameHindi: 'फूलगोभी', emoji: '🥦' },
  { name: 'Cucumber', nameHindi: 'खीरा', emoji: '🥒' },
  { name: 'Brinjal', nameHindi: 'बैगन', emoji: '🍆' },
  { name: 'Peas', nameHindi: 'मटर', emoji: '🫛' },
  { name: 'Lemon', nameHindi: 'नींबू', emoji: '🍋' }
];

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RatingStarsComponent, SkeletonLoaderComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-[#0F1419] via-[#1A1F2E] to-[#0F1419] py-12">
      <div class="page-container">
        <div class="mb-10 fade-in">
          <h1 class="text-4xl font-bold font-[Poppins] mb-2 bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">🔍 Discover Vendors</h1>
          <p class="text-gray-400 text-lg">Find fresh, organic produce from local farmers near you</p>
        </div>

        <!-- Search Bar -->
        <div class="relative mb-8 scale-in">
          <div class="absolute inset-0 bg-gradient-to-r from-yellow-600/20 to-cyan-600/20 rounded-2xl blur-xl -z-10"></div>
          <span class="absolute left-5 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
          <input [(ngModel)]="query" (ngModelChange)="onQueryChange($event)"
                 type="text" placeholder="Search for vegetables, fruits... (English or Hindi)"
                 class="sm-input pl-16 h-16 text-base shadow-lg border-2 border-transparent focus:border-yellow-400 rounded-2xl text-white placeholder-gray-500">
          <button *ngIf="query" (click)="clearQuery()"
                  class="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 text-2xl transition-colors">×</button>
        </div>

        <!-- Search Bar -->
        <div class="relative mb-8 scale-in">
          <div class="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-2xl blur-xl -z-10"></div>
          <span class="absolute left-5 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
          <input [(ngModel)]="query" (ngModelChange)="onQueryChange($event)"
                 type="text" placeholder="Search for vegetables, fruits... (English or Hindi)"
                 class="sm-input pl-16 h-16 text-base shadow-lg border-2 border-transparent focus:border-emerald-400 rounded-2xl">
          <button *ngIf="query" (click)="clearQuery()"
                  class="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-2xl transition-colors">×</button>
        </div>

        <!-- Autocomplete Suggestions -->
        <div *ngIf="suggestions().length" class="glass border border-gray-700 rounded-2xl p-2 mb-6 shadow-lg">
          <button *ngFor="let s of suggestions()" (click)="selectSuggestion(s)"
                  class="w-full flex items-center gap-3 px-5 py-3.5 text-sm text-gray-300 hover:bg-gray-800/50 rounded-xl transition-all duration-200 text-left group">
            <span class="text-yellow-400 group-hover:scale-125 transition-transform">🔍</span>
            <span class="font-medium">{{ s }}</span>
            <span class="text-gray-600 text-xs ml-auto">↵</span>
          </button>
        </div>

        <!-- Quick Filter Chips -->
        <div *ngIf="!query" class="mb-10 fade-in">
          <h3 class="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider">Popular Searches</h3>
          <div class="flex flex-wrap gap-3">
            <button *ngFor="let item of quickItems" (click)="selectSuggestion(item.name)"
                    class="flex items-center gap-2.5 glass border border-gray-700 rounded-full px-5 py-2.5 text-sm hover:border-yellow-500/50 hover:bg-gray-800/40 transition-all duration-300 group shadow-sm hover:shadow-lg hover:scale-105">
              <span class="text-lg group-hover:scale-125 transition-transform">{{ item.emoji }}</span>
              <span class="text-gray-300 font-semibold">{{ item.name }}</span>
              <span class="text-gray-600 text-xs">{{ item.nameHindi }}</span>
            </button>
          </div>
        </div>

        <!-- Seasonal -->
        <div *ngIf="!query && seasonal().length" class="mb-12 fade-in">
          <h3 class="text-2xl font-bold font-[Poppins] mb-6 text-white">🌾 In Season Now</h3>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div *ngFor="let item of seasonal().slice(0, 4); let i = index"
                 (click)="selectSuggestion(item.name)"
                 class="sm-card p-6 text-center cursor-pointer group hover:shadow-xl transition-all duration-300 hover:scale-105 fade-in" [style.animation-delay]="(i * 0.1) + 's'">
              <div class="relative mb-4">
                <div class="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-cyan-500/20 rounded-full blur-lg opacity-0 group-hover:opacity-60 transition-opacity"></div>
                <img [src]="item.image" [alt]="item.name" class="w-16 h-16 rounded-full mx-auto object-cover bg-gradient-to-br from-yellow-900 to-gray-900 relative">
              </div>
              <p class="font-bold text-sm text-white mb-1">{{ item.name }}</p>
              <p class="text-xs text-gray-500 mb-3">{{ item.nameHindi }}</p>
              <span class="inline-block px-3 py-1.5 bg-gradient-to-r from-yellow-500/20 to-cyan-500/20 text-yellow-300 text-xs font-bold rounded-full border border-yellow-500/30">Fresh 🌿</span>
            </div>
          </div>
        </div>

        <!-- Results -->
        <div *ngIf="query && (loading() || results().length > 0)">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-2xl font-bold font-[Poppins] text-white">Results for "<span class="text-yellow-400">{{ query }}</span>"</h3>
            </div>
            <span *ngIf="results().length > 0" class="px-4 py-2 bg-gradient-to-r from-yellow-500/20 to-cyan-500/20 text-yellow-300 text-sm font-bold rounded-full border border-yellow-500/30">{{ results().length }} found</span>
          </div>

          <div *ngIf="loading()" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <app-skeleton-loader type="vendor-card" *ngFor="let i of [1,2,3]"></app-skeleton-loader>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let vendor of results(); let i = index; trackBy: trackById" class="vendor-card fade-in" [style.animation-delay]="(i * 0.08) + 's'">
              <div class="h-44 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden relative group">
                <img *ngIf="vendor.coverImage" [src]="vendor.coverImage" [alt]="vendor.shopName"
                     class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy">
                <div *ngIf="!vendor.coverImage" class="w-full h-full flex items-center justify-center text-6xl group-hover:scale-125 transition-transform">🏪</div>
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div class="absolute top-3 right-3">
                  <span [class]="vendor.isOpen ? 'bg-cyan-500 text-white' : 'bg-gray-600 text-white'"
                        class="text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                    {{ vendor.isOpen ? '🟢 Open' : '⚫ Closed' }}
                  </span>
                </div>
              </div>
              <div class="p-5 relative z-10">
                <h3 class="font-bold text-lg text-white mb-2">{{ vendor.shopName }}</h3>
                <p class="text-xs text-gray-500 mb-3 truncate">📍 {{ vendor.address }}</p>
                <div class="flex items-center justify-between pt-3 border-t border-gray-700">
                  <app-rating-stars [rating]="vendor.rating" [count]="vendor.reviewCount" [showCount]="true" [size]="12"></app-rating-stars>
                  <a [routerLink]="['/customer/vendor', vendor.id]"
                     class="text-sm font-bold text-yellow-400 hover:text-yellow-300 hover:underline transition-colors">View →</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- No results -->
        <div *ngIf="query && !loading() && results().length === 0" class="text-center py-24 scale-in">
          <div class="text-7xl mb-6 animate-float">🔍</div>
          <h3 class="text-2xl font-bold text-white mb-3">No vendors found for "<span class="text-yellow-400">{{ query }}</span>"</h3>
          <p class="text-gray-400 text-base mb-8">Try a different search term or explore our seasonal picks above</p>
          <button (click)="clearQuery()" class="btn-primary">← Try Another Search</button>
        </div>
      </div>
    </div>
  `
})
export class SearchComponent implements OnInit {
  private searchService = inject(SearchService);
  private vendorService = inject(VendorService);

  query = '';
  results = signal<Vendor[]>([]);
  suggestions = signal<string[]>([]);
  loading = signal(false);
  seasonal = signal<any[]>([]);

  quickItems = QUICK_ITEMS;

  ngOnInit(): void {
    this.searchService.suggestions$.subscribe(s => this.suggestions.set(s));
    this.searchService.getSeasonalItems().subscribe({ next: s => this.seasonal.set(s), error: () => {} });
  }

  onQueryChange(q: string): void {
    this.searchService.setQuery(q);
    clearTimeout((this as any)._timer);
    if (q.length > 1) {
      this.loading.set(true);
      (this as any)._timer = setTimeout(() => this.doSearch(q), 500);
    } else {
      this.results.set([]);
    }
  }

  selectSuggestion(s: string): void {
    this.query = s;
    this.suggestions.set([]);
    this.doSearch(s);
  }

  clearQuery(): void {
    this.query = '';
    this.results.set([]);
    this.suggestions.set([]);
  }

  private doSearch(q: string): void {
    // Use user's last known location or default
    const lat = 28.6139, lng = 77.2090, radius = 5;
    this.vendorService.getNearbyVendors({ lat, lng, radius, product: q }).subscribe({
      next: r => { this.results.set(r.content); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  trackById(_: number, v: Vendor): number { return v.id; }
}
