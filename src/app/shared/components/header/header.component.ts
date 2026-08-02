import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="header glass sticky top-0 z-[200] border-b border-white/10 shadow-sm">
      <div class="page-container flex items-center justify-between h-16">

        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-3 no-underline group">
          <div class="relative w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
            <span class="text-white text-lg font-bold font-[Poppins]">🥬</span>
          </div>
          <div class="flex flex-col">
            <span class="text-slate-900 font-bold text-lg font-[Poppins] bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">SabziMitra</span>
            <span class="text-xs text-slate-500 font-medium">Premium Organic</span>
          </div>
        </a>

        <!-- Desktop Nav — signal call with () -->
        <nav class="hidden md:flex items-center gap-8" *ngIf="authService.currentUser()">
          <ng-container *ngIf="authService.currentUser()?.role === 'CUSTOMER'">
            <a routerLink="/customer/map" routerLinkActive="after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-500 relative after:content-['']"
               class="relative text-slate-600 hover:text-emerald-600 transition-colors text-sm font-medium pb-1">
              🗺️ Explore
            </a>
            <a routerLink="/customer/search" routerLinkActive="after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-500 relative after:content-['']"
               class="relative text-slate-600 hover:text-emerald-600 transition-colors text-sm font-medium pb-1">
              🔍 Search
            </a>
            <a routerLink="/customer/favorites" routerLinkActive="after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-500 relative after:content-['']"
               class="relative text-slate-600 hover:text-emerald-600 transition-colors text-sm font-medium pb-1">
              ❤️ Saved
            </a>
          </ng-container>
          <ng-container *ngIf="authService.currentUser()?.role === 'VENDOR'">
            <a routerLink="/vendor/dashboard" routerLinkActive="after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-500 relative after:content-['']"
               class="relative text-slate-600 hover:text-emerald-600 transition-colors text-sm font-medium pb-1">
              📊 Dashboard
            </a>
            <a routerLink="/vendor/inventory" routerLinkActive="after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-500 relative after:content-['']"
               class="relative text-slate-600 hover:text-emerald-600 transition-colors text-sm font-medium pb-1">
              📦 Inventory
            </a>
            <a routerLink="/vendor/add-product" routerLinkActive="after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-emerald-500 relative after:content-['']"
               class="relative text-slate-600 hover:text-emerald-600 transition-colors text-sm font-medium pb-1">
              ➕ Add Item
            </a>
          </ng-container>
        </nav>

        <!-- Right actions -->
        <div class="flex items-center gap-4">
          <ng-container *ngIf="authService.currentUser(); else guestActions">
            <!-- Notification bell -->
            <button (click)="toggleNotifications()"
                    class="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-all duration-200 group">
              <span class="text-lg group-hover:scale-110 transition-transform">🔔</span>
              <span *ngIf="(notifService.unreadCount$ | async)! > 0"
                    class="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-orange-400 to-red-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold shadow-md animate-pulse">
                {{ notifService.unreadCount$ | async }}
              </span>
            </button>

            <!-- Avatar + dropdown -->
            <div class="relative">
              <button (click)="toggleMenu()"
                      class="flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-200 transition-all duration-200 border border-slate-200 shadow-sm hover:shadow-md group">
                <div class="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold group-hover:scale-105 transition-transform">
                  {{ (authService.currentUser()?.name || 'U')[0].toUpperCase() }}
                </div>
                <span class="text-sm font-medium text-slate-700 max-w-[100px] truncate hidden sm:inline">
                  {{ authService.currentUser()?.name }}
                </span>
                <span class="text-xs text-slate-400 group-hover:text-slate-600 transition-colors">▾</span>
              </button>

              <div *ngIf="menuOpen()"
                   class="absolute right-0 top-12 w-56 bg-white/95 backdrop-filter backdrop-blur-lg rounded-2xl shadow-xl py-2 border border-white/30 z-50 fade-in">
                <a routerLink="/vendor/profile" *ngIf="authService.currentUser()?.role === 'VENDOR'"
                   class="flex items-center gap-3 px-5 py-3 text-sm text-slate-700 hover:bg-emerald-50 transition-colors group">
                  <span class="group-hover:scale-110 transition-transform">⚙️</span>
                  My Shop
                </a>
                <a routerLink="/chat"
                   class="flex items-center gap-3 px-5 py-3 text-sm text-slate-700 hover:bg-emerald-50 transition-colors group">
                  <span class="group-hover:scale-110 transition-transform">💬</span>
                  Messages
                </a>
                <div class="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent my-2 mx-4"></div>
                <button (click)="logout()"
                        class="w-full flex items-center gap-3 px-5 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors group font-medium">
                  <span class="group-hover:scale-110 transition-transform">🚪</span>
                  Logout
                </button>
              </div>
            </div>
          </ng-container>

          <ng-template #guestActions>
            <a routerLink="/auth/login" class="btn-secondary text-sm py-2.5 px-6">Sign In</a>
            <a routerLink="/auth/register" class="btn-primary text-sm py-2.5 px-6 font-semibold">Get Started</a>
          </ng-template>

          <!-- Mobile hamburger -->
          <button (click)="mobileMenu.set(!mobileMenu())"
                  class="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#E6E6E6]">
            <span class="text-lg">☰</span>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div *ngIf="mobileMenu()"
           class="md:hidden bg-white border-t border-[#E6E6E6] px-4 py-3 flex flex-col gap-3">
        <ng-container *ngIf="authService.currentUser()?.role === 'CUSTOMER'">
          <a routerLink="/customer/map" (click)="mobileMenu.set(false)" class="text-[#252525] py-2 font-medium">🗺️ Map</a>
          <a routerLink="/customer/search" (click)="mobileMenu.set(false)" class="text-[#252525] py-2 font-medium">🔍 Search</a>
          <a routerLink="/customer/favorites" (click)="mobileMenu.set(false)" class="text-[#252525] py-2 font-medium">❤️ Favorites</a>
        </ng-container>
        <ng-container *ngIf="authService.currentUser()?.role === 'VENDOR'">
          <a routerLink="/vendor/dashboard" (click)="mobileMenu.set(false)" class="text-[#252525] py-2 font-medium">📊 Dashboard</a>
          <a routerLink="/vendor/inventory" (click)="mobileMenu.set(false)" class="text-[#252525] py-2 font-medium">📦 Inventory</a>
          <a routerLink="/vendor/add-product" (click)="mobileMenu.set(false)" class="text-[#252525] py-2 font-medium">➕ Add Item</a>
        </ng-container>
      </div>
    </header>
  `,
  styles: [`.header { transition: box-shadow 0.3s; }`]
})
export class HeaderComponent {
  authService  = inject(AuthService);
  notifService = inject(NotificationService);

  menuOpen   = signal(false);
  mobileMenu = signal(false);
  notifOpen  = signal(false);

  toggleMenu(): void           { this.menuOpen.update(v => !v); }
  toggleNotifications(): void  { this.notifOpen.update(v => !v); }
  logout(): void               { this.menuOpen.set(false); this.authService.logout(); }
}
