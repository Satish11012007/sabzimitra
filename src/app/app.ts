import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { AuthService } from './core/services/auth.service';
import { NotificationService } from './core/services/notification.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, HeaderComponent, FooterComponent, ToastComponent],
  // Explicit template — do not rely on app.html
  template: `
    <div class="min-h-screen flex flex-col bg-gradient-to-br from-white via-slate-50 to-white relative overflow-x-hidden">
      <!-- Animated background elements -->
      <div class="fixed inset-0 pointer-events-none overflow-hidden">
        <div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-100/20 to-cyan-100/20 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div class="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-100/20 to-blue-100/20 rounded-full blur-3xl opacity-60 translate-y-1/2 -translate-x-1/2 animate-pulse" style="animation-delay: 1s"></div>
      </div>
      
      <div class="relative z-10">
        <app-header></app-header>
        <main class="flex-1">
          <router-outlet></router-outlet>
        </main>
        <app-footer></app-footer>
        <app-toast></app-toast>
      </div>
    </div>
  `
})
export class App implements OnInit {
  private authService = inject(AuthService);
  private notifService = inject(NotificationService);

  ngOnInit(): void {
    // Refresh user session on app startup
    if (this.authService.getAccessToken()) {
      this.authService.fetchCurrentUser().subscribe({ error: () => {} });
      this.notifService.loadNotifications().subscribe({ error: () => {} });
    }
  }
}
