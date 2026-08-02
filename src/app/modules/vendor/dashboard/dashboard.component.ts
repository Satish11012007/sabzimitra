import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VendorService } from '../../../core/services/vendor.service';
import { NotificationService } from '../../../core/services/notification.service';
import { DashboardStats, VendorDetail } from '../../../core/models';

@Component({
  selector: 'app-vendor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 pb-16">
      <!-- Header Banner -->
      <div class="bg-gradient-to-r from-emerald-600 via-emerald-500 to-cyan-500 text-white py-12 relative overflow-hidden">
        <!-- Animated background -->
        <div class="absolute inset-0 opacity-20">
          <div class="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-float"></div>
          <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-float" style="animation-delay: 2s"></div>
        </div>
        
        <div class="page-container relative z-10">
          <div class="flex items-center justify-between flex-wrap gap-6">
            <div class="scale-in">
              <h1 class="text-white text-3xl font-bold mb-2">Good morning 👋</h1>
              <p class="text-emerald-100 text-base font-medium">{{ vendor()?.shopName || 'Your Shop' }}</p>
            </div>
            <div class="flex items-center gap-3">
              <!-- Live Toggle -->
              <div class="flex items-center gap-4 bg-white/15 backdrop-blur-lg rounded-full px-6 py-3 border border-white/20 shadow-lg">
                <div [class]="isOpen() ? 'w-3 h-3 rounded-full bg-emerald-300 shadow-lg shadow-emerald-400 pulse-glow' : 'w-3 h-3 rounded-full bg-slate-300 shadow-lg shadow-slate-400'"></div>
                <span class="text-sm font-bold tracking-wide">{{ isOpen() ? '🔴 LIVE' : '⚫ OFFLINE' }}</span>
                <label class="relative inline-flex items-center cursor-pointer ml-2">
                  <input type="checkbox" [checked]="isOpen()" (change)="toggleStatus($event)" class="sr-only peer">
                  <div class="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-400 shadow-inner"></div>
                </label>
              </div>
              <a routerLink="/vendor/add-product" class="bg-white text-emerald-600 font-semibold rounded-full px-7 py-3 text-sm hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center gap-2 shadow-md hover:bg-slate-50 font-[Poppins]">
                ➕ Add Item
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="page-container py-6">
        <!-- Stats Grid -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <ng-container *ngIf="loading()">
            <div *ngFor="let i of [1,2,3,4]" class="skeleton h-24 rounded-xl"></div>
          </ng-container>
          <ng-container *ngIf="!loading() && stats()">
            <div class="sm-card p-6 fade-in" style="animation-delay: 0.1s">
              <div class="flex items-start justify-between mb-3">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider font-bold mb-2">Today's Views</p>
                  <p class="text-3xl font-bold bg-gradient-to-br from-slate-900 to-slate-700 bg-clip-text text-transparent">{{ stats()!.totalViews }}</p>
                </div>
                <span class="text-3xl">👁️</span>
              </div>
              <span class="text-xs text-slate-600 font-medium">customers viewed</span>
            </div>
            <div class="sm-card p-6 fade-in" style="animation-delay: 0.2s">
              <div class="flex items-start justify-between mb-3">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider font-bold mb-2">Active Items</p>
                  <p class="text-3xl font-bold bg-gradient-to-br from-emerald-600 to-emerald-400 bg-clip-text text-transparent">{{ stats()!.activeItems }}</p>
                </div>
                <span class="text-3xl">✅</span>
              </div>
              <span class="text-xs text-emerald-600 font-medium">in inventory</span>
            </div>
            <div class="sm-card p-6 fade-in" style="animation-delay: 0.3s">
              <div class="flex items-start justify-between mb-3">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider font-bold mb-2">Pending Requests</p>
                  <p class="text-3xl font-bold bg-gradient-to-br from-orange-600 to-orange-400 bg-clip-text text-transparent">{{ stats()!.pendingRequests }}</p>
                </div>
                <span class="text-3xl">🔔</span>
              </div>
              <span class="text-xs text-orange-600 font-medium">customers waiting</span>
            </div>
            <div class="sm-card p-6 fade-in" style="animation-delay: 0.4s">
              <div class="flex items-start justify-between mb-3">
                <div>
                  <p class="text-xs text-slate-500 uppercase tracking-wider font-bold mb-2">Weekly Revenue</p>
                  <p class="text-3xl font-bold bg-gradient-to-br from-cyan-600 to-blue-400 bg-clip-text text-transparent">₹{{ getTotalRevenue() }}</p>
                </div>
                <span class="text-3xl">📈</span>
              </div>
              <span class="text-xs text-cyan-600 font-medium">this week</span>
            </div>
          </ng-container>
        </div>

        <!-- Quick Actions -->
        <div class="sm-card p-7 mb-8 slide-up">
          <h2 class="text-xl font-bold text-slate-900 mb-5 font-[Poppins]">⚡ Quick Actions</h2>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <a routerLink="/vendor/add-product"
               class="flex flex-col items-center gap-3 p-5 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer border border-blue-100/50 group">
              <span class="text-4xl group-hover:rotate-12 transition-transform">📸</span>
              <span class="text-xs font-bold text-slate-700 text-center">Add by Photo</span>
            </a>
            <button (click)="markAllSoldOut()"
                    class="flex flex-col items-center gap-3 p-5 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-300 border border-red-100/50 group">
              <span class="text-4xl group-hover:animate-bounce">🔴</span>
              <span class="text-xs font-bold text-slate-700 text-center">Mark Sold Out</span>
            </button>
            <button (click)="duplicateYesterday()" [disabled]="duplicating()"
                    class="flex flex-col items-center gap-3 p-5 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-300 disabled:opacity-50 border border-purple-100/50 group">
              <span class="text-4xl group-hover:rotate-180 transition-transform duration-500">🔄</span>
              <span class="text-xs font-bold text-slate-700 text-center">{{ duplicating() ? 'Copying...' : 'Yesterday Stock' }}</span>
            </button>
            <a routerLink="/vendor/inventory"
               class="flex flex-col items-center gap-3 p-5 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-300 border border-emerald-100/50 group">
              <span class="text-4xl group-hover:bounce-in">📦</span>
              <span class="text-xs font-bold text-slate-700 text-center">Manage Items</span>
            </a>
          </div>
        </div>

        <!-- Weekly Revenue Chart (Simple bar chart using CSS) -->
        <div *ngIf="stats()?.weeklyRevenue?.length" class="sm-card p-5 mb-6">
          <h2 class="text-lg font-bold text-[#252525] mb-4">📈 Weekly Revenue</h2>
          <div class="flex items-end gap-2 h-28">
            <div *ngFor="let val of stats()!.weeklyRevenue; let i = index"
                 class="flex-1 flex flex-col items-center gap-1">
              <span class="text-xs text-[#7D7D7D] font-medium">₹{{ val }}</span>
              <div class="w-full rounded-t-md transition-all duration-500"
                   [style.height.%]="getBarHeight(val)"
                   [style.background]="i === 6 ? '#7B9699' : '#BAC8B1'"
                   style="min-height: 4px; max-height: 80px;"></div>
              <span class="text-xs text-[#7D7D7D]">{{ getDayLabel(i) }}</span>
            </div>
          </div>
        </div>

        <!-- Top Products -->
        <div *ngIf="stats()?.topProducts?.length" class="sm-card p-5">
          <h2 class="text-lg font-bold text-[#252525] mb-4">🏆 Top Products This Week</h2>
          <div class="space-y-3">
            <div *ngFor="let p of stats()!.topProducts; let i = index" class="flex items-center gap-3">
              <span class="w-6 h-6 bg-[#7B9699] rounded-full flex items-center justify-center text-white text-xs font-bold">
                {{ i + 1 }}
              </span>
              <div class="flex-1">
                <div class="flex justify-between mb-1">
                  <span class="text-sm font-medium text-[#252525]">{{ p.name }}</span>
                  <span class="text-sm font-bold text-[#7B9699]">{{ p.count }} sold</span>
                </div>
                <div class="h-1.5 bg-[#E6E6E6] rounded-full">
                  <div class="h-1.5 bg-[#7B9699] rounded-full transition-all duration-700"
                       [style.width.%]="getTopBarWidth(p.count)"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class VendorDashboardComponent implements OnInit {
  private vendorService = inject(VendorService);
  private notifService = inject(NotificationService);

  vendor = signal<VendorDetail | null>(null);
  stats = signal<DashboardStats | null>(null);
  loading = signal(true);
  isOpen = signal(false);
  duplicating = signal(false);

  private readonly DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  ngOnInit(): void {
    this.vendorService.getMyProfile().subscribe({ next: v => { this.vendor.set(v); this.isOpen.set(v.isOpen); }, error: () => {} });
    this.vendorService.getDashboardStats().subscribe({ next: s => { this.stats.set(s); this.loading.set(false); }, error: () => this.loading.set(false) });
  }

  toggleStatus(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.vendorService.updateStatus(checked).subscribe({
      next: () => { this.isOpen.set(checked); this.notifService.success(checked ? 'Your shop is now LIVE! 🟢' : 'Shop set to offline'); }
    });
  }

  markAllSoldOut(): void {
    this.vendorService.markAllSoldOut().subscribe({ next: () => this.notifService.info('All items marked as sold out') });
  }

  duplicateYesterday(): void {
    this.duplicating.set(true);
    this.vendorService.duplicateYesterdayStock().subscribe({
      next: () => { this.duplicating.set(false); this.notifService.success("Yesterday's stock duplicated! ✅"); },
      error: () => this.duplicating.set(false)
    });
  }

  getTotalRevenue(): string {
    const total = this.stats()?.weeklyRevenue?.reduce((a, b) => a + b, 0) ?? 0;
    return total >= 1000 ? `${(total / 1000).toFixed(1)}k` : total.toString();
  }

  getBarHeight(val: number): number {
    const max = Math.max(...(this.stats()?.weeklyRevenue ?? [1]));
    return max > 0 ? Math.round((val / max) * 100) : 4;
  }

  getDayLabel(i: number): string { return this.DAYS[i] ?? ''; }

  getTopBarWidth(count: number): number {
    const max = Math.max(...(this.stats()?.topProducts?.map(p => p.count) ?? [1]));
    return max > 0 ? Math.round((count / max) * 100) : 10;
  }
}
