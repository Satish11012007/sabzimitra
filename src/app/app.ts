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
    <div class="min-h-screen flex flex-col bg-gradient-to-b from-[#0F1419] via-[#1A1F2E] to-[#0F1419] relative overflow-x-hidden">
      <!-- Luxury background orbs -->
      <div class="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div class="absolute top-20 right-1/4 w-96 h-96 bg-gradient-to-br from-yellow-600/10 to-transparent rounded-full blur-3xl opacity-40"></div>
        <div class="absolute bottom-32 -left-48 w-96 h-96 bg-gradient-to-tr from-cyan-600/10 to-transparent rounded-full blur-3xl opacity-30"></div>
        <div class="absolute top-1/2 left-1/3 w-80 h-80 bg-gradient-to-br from-purple-600/5 to-transparent rounded-full blur-3xl opacity-20"></div>
      </div>
      
      <div class="relative z-10 flex flex-col min-h-screen">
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
