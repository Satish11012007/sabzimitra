import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('800ms cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1000ms cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 1 }))
      ])
    ])
  ],
  template: `
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20 px-4">
      <div class="absolute inset-0 z-0">
        <div class="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-bl from-yellow-600/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div class="relative z-10 max-w-6xl mx-auto text-center">
        <div [@fadeInUp] class="mb-8 inline-block">
          <div class="px-4 py-2 rounded-full glass border border-gray-700 inline-flex items-center gap-2">
            <span class="text-sm text-gray-300">✨ Experience the future of fresh produce</span>
          </div>
        </div>

        <h1 [@fadeInUp] class="text-5xl md:text-7xl font-black mb-6 text-white leading-tight" style="animation-delay: 0.1s">
          Premium Organic from <span class="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">Your Community</span>
        </h1>

        <p [@fadeInUp] class="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed" style="animation-delay: 0.2s">
          Connect with local farmers and vendors delivering the freshest, most sustainable vegetables and fruits directly to your doorstep
        </p>

        <div [@fadeInUp] class="flex flex-col sm:flex-row gap-4 justify-center mb-16" style="animation-delay: 0.3s">
          <a routerLink="/auth/register" class="btn-primary text-lg">Get Started Free</a>
          <a routerLink="/customer/search" class="btn-secondary text-lg">Explore Now</a>
        </div>

        <div [@fadeIn] class="relative" style="animation-delay: 0.4s">
          <div class="glass rounded-3xl border border-gray-700 overflow-hidden p-1">
            <div class="bg-gradient-to-b from-gray-900/40 to-black rounded-3xl aspect-video flex items-center justify-center">
              <div class="text-center">
                <div class="text-6xl mb-3">🥬</div>
                <p class="text-gray-400">Beautiful vendor marketplace preview</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="relative py-24 px-4 overflow-hidden">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <h2 [@fadeInUp] class="text-4xl md:text-5xl font-black text-white mb-4">Why Choose SabziMitra</h2>
          <p [@fadeInUp] class="text-xl text-gray-400" style="animation-delay: 0.1s">Everything you need for premium organic produce</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <!-- Feature 1 -->
          <div [@fadeInUp] class="group" style="animation-delay: 0.2s">
            <div class="glass border border-gray-700 rounded-2xl p-8 h-full hover:border-yellow-500/50 transition-all duration-300">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-transparent flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                🌱
              </div>
              <h3 class="text-2xl font-bold text-white mb-3">100% Organic</h3>
              <p class="text-gray-400 leading-relaxed">Certified organic produce sourced directly from trusted local farmers and vendors</p>
            </div>
          </div>

          <!-- Feature 2 -->
          <div [@fadeInUp] class="group" style="animation-delay: 0.3s">
            <div class="glass border border-gray-700 rounded-2xl p-8 h-full hover:border-cyan-500/50 transition-all duration-300">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-transparent flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                ⚡
              </div>
              <h3 class="text-2xl font-bold text-white mb-3">Super Fresh</h3>
              <p class="text-gray-400 leading-relaxed">Farm-to-fork in hours, not days. Delivered fresh and ready to cook</p>
            </div>
          </div>

          <!-- Feature 3 -->
          <div [@fadeInUp] class="group" style="animation-delay: 0.4s">
            <div class="glass border border-gray-700 rounded-2xl p-8 h-full hover:border-yellow-500/50 transition-all duration-300">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-transparent flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                👥
              </div>
              <h3 class="text-2xl font-bold text-white mb-3">Community First</h3>
              <p class="text-gray-400 leading-relaxed">Support local farmers and build a sustainable food ecosystem in your area</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="relative py-24 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <h2 [@fadeInUp] class="text-4xl md:text-5xl font-black text-white mb-4">How It Works</h2>
          <p [@fadeInUp] class="text-xl text-gray-400" style="animation-delay: 0.1s">3 simple steps to fresh, organic produce</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Step 1 -->
          <div [@fadeInUp] class="text-center" style="animation-delay: 0.2s">
            <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 mb-6">
              <span class="text-4xl">1</span>
            </div>
            <h3 class="text-2xl font-bold text-white mb-3">Browse Vendors</h3>
            <p class="text-gray-400">Explore local farmers and vendors in your area with their complete inventory</p>
          </div>

          <!-- Step 2 -->
          <div [@fadeInUp] class="text-center" style="animation-delay: 0.3s">
            <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 mb-6">
              <span class="text-4xl">2</span>
            </div>
            <h3 class="text-2xl font-bold text-white mb-3">Select & Order</h3>
            <p class="text-gray-400">Choose your favorite organic produce and connect with vendors directly</p>
          </div>

          <!-- Step 3 -->
          <div [@fadeInUp] class="text-center" style="animation-delay: 0.4s">
            <div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 mb-6">
              <span class="text-4xl">3</span>
            </div>
            <h3 class="text-2xl font-bold text-white mb-3">Get Fresh Daily</h3>
            <p class="text-gray-400">Receive farm-fresh produce delivered to your doorstep quickly and safely</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="relative py-24 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <h2 [@fadeInUp] class="text-4xl md:text-5xl font-black text-white mb-4">Loved by Communities</h2>
          <p [@fadeInUp] class="text-xl text-gray-400" style="animation-delay: 0.1s">Real stories from real customers</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <!-- Testimonial 1 -->
          <div [@fadeInUp] class="glass border border-gray-700 rounded-2xl p-8" style="animation-delay: 0.2s">
            <div class="flex gap-1 mb-4">
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
            </div>
            <p class="text-gray-300 mb-6 italic">"The freshest vegetables I've ever bought. It's like getting them straight from the farm!"</p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-cyan-500 flex items-center justify-center text-white font-bold">R</div>
              <div>
                <p class="font-semibold text-white">Rajesh Kumar</p>
                <p class="text-sm text-gray-500">Delhi, India</p>
              </div>
            </div>
          </div>

          <!-- Testimonial 2 -->
          <div [@fadeInUp] class="glass border border-gray-700 rounded-2xl p-8" style="animation-delay: 0.3s">
            <div class="flex gap-1 mb-4">
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
            </div>
            <p class="text-gray-300 mb-6 italic">"Supporting local farmers feels great, and I save money compared to supermarkets. Win-win!"</p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-yellow-500 flex items-center justify-center text-white font-bold">P</div>
              <div>
                <p class="font-semibold text-white">Priya Singh</p>
                <p class="text-sm text-gray-500">Mumbai, India</p>
              </div>
            </div>
          </div>

          <!-- Testimonial 3 -->
          <div [@fadeInUp] class="glass border border-gray-700 rounded-2xl p-8" style="animation-delay: 0.4s">
            <div class="flex gap-1 mb-4">
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
              <span class="text-yellow-400">⭐</span>
            </div>
            <p class="text-gray-300 mb-6 italic">"Love how easy it is to find vendors near me. The interface is intuitive and beautiful!"</p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-cyan-500 flex items-center justify-center text-white font-bold">A</div>
              <div>
                <p class="font-semibold text-white">Amit Patel</p>
                <p class="text-sm text-gray-500">Bangalore, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section class="relative py-24 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <h2 [@fadeInUp] class="text-4xl md:text-5xl font-black text-white mb-4">Simple Pricing</h2>
          <p [@fadeInUp] class="text-xl text-gray-400" style="animation-delay: 0.1s">Choose the plan that works for you</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Basic Plan -->
          <div [@fadeInUp] class="glass border border-gray-700 rounded-2xl p-8" style="animation-delay: 0.2s">
            <h3 class="text-2xl font-bold text-white mb-2">Customer</h3>
            <p class="text-gray-400 mb-6">Perfect for individuals</p>
            <div class="text-4xl font-black text-white mb-6">Free</div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center gap-3 text-gray-300">
                <span class="text-yellow-400">✓</span> Browse vendors
              </li>
              <li class="flex items-center gap-3 text-gray-300">
                <span class="text-yellow-400">✓</span> Search products
              </li>
              <li class="flex items-center gap-3 text-gray-300">
                <span class="text-yellow-400">✓</span> Direct messaging
              </li>
              <li class="flex items-center gap-3 text-gray-300">
                <span class="text-yellow-400">✓</span> Save favorites
              </li>
            </ul>
            <a routerLink="/auth/register" class="btn-secondary w-full text-center">Get Started</a>
          </div>

          <!-- Pro Plan (Featured) -->
          <div [@fadeInUp] class="relative" style="animation-delay: 0.3s">
            <div class="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-cyan-500 rounded-2xl blur opacity-25"></div>
            <div class="glass border border-yellow-500/50 rounded-2xl p-8 relative">
              <div class="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-yellow-500 to-cyan-500 rounded-full text-sm font-bold text-black">MOST POPULAR</div>
              <h3 class="text-2xl font-bold text-white mb-2">Vendor</h3>
              <p class="text-gray-400 mb-6">Perfect for farmers & vendors</p>
              <div class="text-4xl font-black text-white mb-6">₹499<span class="text-lg text-gray-400">/mo</span></div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center gap-3 text-gray-300">
                  <span class="text-cyan-400">✓</span> Create shop profile
                </li>
                <li class="flex items-center gap-3 text-gray-300">
                  <span class="text-cyan-400">✓</span> Upload inventory
                </li>
                <li class="flex items-center gap-3 text-gray-300">
                  <span class="text-cyan-400">✓</span> Analytics dashboard
                </li>
                <li class="flex items-center gap-3 text-gray-300">
                  <span class="text-cyan-400">✓</span> Customer messaging
                </li>
              </ul>
              <a routerLink="/auth/register" class="btn-primary w-full text-center">Start Selling</a>
            </div>
          </div>

          <!-- Enterprise Plan -->
          <div [@fadeInUp] class="glass border border-gray-700 rounded-2xl p-8" style="animation-delay: 0.4s">
            <h3 class="text-2xl font-bold text-white mb-2">Enterprise</h3>
            <p class="text-gray-400 mb-6">For organizations & groups</p>
            <div class="text-4xl font-black text-white mb-6">Custom</div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center gap-3 text-gray-300">
                <span class="text-yellow-400">✓</span> Custom branding
              </li>
              <li class="flex items-center gap-3 text-gray-300">
                <span class="text-yellow-400">✓</span> API access
              </li>
              <li class="flex items-center gap-3 text-gray-300">
                <span class="text-yellow-400">✓</span> Priority support
              </li>
              <li class="flex items-center gap-3 text-gray-300">
                <span class="text-yellow-400">✓</span> Advanced analytics
              </li>
            </ul>
            <button class="btn-secondary w-full text-center cursor-pointer">Contact Sales</button>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="relative py-24 px-4 overflow-hidden">
      <div class="max-w-4xl mx-auto text-center">
        <div class="glass border border-gray-700 rounded-3xl p-12 md:p-16">
          <h2 [@fadeInUp] class="text-4xl md:text-5xl font-black text-white mb-6">Ready to Transform Your Food Experience?</h2>
          <p [@fadeInUp] class="text-xl text-gray-400 mb-10" style="animation-delay: 0.1s">Join thousands of customers enjoying premium organic produce from local farmers</p>
          <div [@fadeInUp] class="flex flex-col sm:flex-row gap-4 justify-center" style="animation-delay: 0.2s">
            <a routerLink="/auth/register" class="btn-primary text-lg">Start Your Journey</a>
            <a routerLink="/customer/search" class="btn-secondary text-lg">Explore Vendors</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      --glass-light: rgba(255, 255, 255, 0.08);
      --glass-border: rgba(255, 255, 255, 0.12);
      --glass-blur: 20px;
    }

    .glass {
      background: linear-gradient(135deg, rgba(26, 31, 46, 0.6), rgba(26, 31, 46, 0.4));
      backdrop-filter: blur(var(--glass-blur));
      -webkit-backdrop-filter: blur(var(--glass-blur));
    }
  `]
})
export class LandingComponent {}
