import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-gradient-to-b from-[#1A1F2E] to-[#0F1419] border-t border-gray-700/50 text-white mt-24">
      <div class="page-container py-16">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
          <!-- Brand -->
          <div class="col-span-1 md:col-span-2">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                <span class="text-2xl font-bold">🥬</span>
              </div>
              <span class="text-white font-black text-2xl font-[Poppins] bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">SabziMitra</span>
            </div>
            <p class="text-gray-400 text-sm leading-relaxed max-w-sm font-light">
              Connecting communities with the freshest organic vegetables and fruits directly from trusted local farmers. Farm to table, sustainably.
            </p>
            <div class="flex gap-3 mt-6">
              <span class="glass rounded-full text-yellow-300 text-xs px-4 py-2 font-semibold border border-yellow-500/30">🌱 Fresh Daily</span>
              <span class="glass rounded-full text-cyan-300 text-xs px-4 py-2 font-semibold border border-cyan-500/30">🏪 Local Vendors</span>
            </div>
          </div>

          <!-- Links -->
          <div>
            <h5 class="text-white font-bold mb-6 text-xs uppercase tracking-widest">Platform</h5>
            <ul class="space-y-3">
              <li><a routerLink="/customer/map" class="text-gray-400 text-sm hover:text-yellow-400 transition-colors duration-200 font-light">Find Vendors</a></li>
              <li><a routerLink="/customer/search" class="text-gray-400 text-sm hover:text-yellow-400 transition-colors duration-200 font-light">Search Products</a></li>
              <li><a routerLink="/auth/register" class="text-gray-400 text-sm hover:text-yellow-400 transition-colors duration-200 font-light">Become a Vendor</a></li>
              <li><a routerLink="/chat" class="text-gray-400 text-sm hover:text-yellow-400 transition-colors duration-200 font-light">Messages</a></li>
            </ul>
          </div>

          <!-- Support -->
          <div>
            <h5 class="text-white font-bold mb-6 text-xs uppercase tracking-widest">Support</h5>
            <ul class="space-y-3">
              <li><span class="text-gray-400 text-sm font-light">📞 +91 98765 43210</span></li>
              <li><span class="text-gray-400 text-sm font-light">✉️ help@sabzimitra.in</span></li>
              <li><span class="text-gray-400 text-sm font-light">🕐 Mon–Sat 8 AM – 8 PM IST</span></li>
            </ul>
          </div>
        </div>

        <div class="border-t border-gray-700/30 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-gray-500 text-xs font-light">© 2026 SabziMitra. All rights reserved. Made with 🌿 in India.</p>
          <div class="flex gap-6">
            <a href="#" class="text-gray-500 text-xs hover:text-yellow-400 transition-colors font-light">Privacy Policy</a>
            <a href="#" class="text-gray-500 text-xs hover:text-yellow-400 transition-colors font-light">Terms of Service</a>
            <a href="#" class="text-gray-500 text-xs hover:text-yellow-400 transition-colors font-light">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
