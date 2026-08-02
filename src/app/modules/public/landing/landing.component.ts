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
      <!-- Dynamic background elements -->
      <div class="absolute inset-0 z-0 overflow-hidden">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-bl from-yellow-600/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan-600/20 to-transparent rounded-full blur-3xl animate-pulse" style="animation-delay: 2s"></div>
        <div class="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-t from-purple-600/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div class="relative z-10 max-w-6xl mx-auto text-center">
        <!-- Badge -->
        <div [@fadeInUp] class="mb-8 inline-block">
          <div class="px-5 py-2.5 rounded-full glass border border-yellow-500/30 inline-flex items-center gap-2 hover:border-yellow-500/50 transition-all">
            <span class="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
            <span class="text-sm font-semibold text-gray-200">Join 50,000+ Happy Customers</span>
          </div>
        </div>

        <!-- Main Headline -->
        <h1 [@fadeInUp] class="text-6xl md:text-8xl font-black mb-8 text-white leading-tight" style="animation-delay: 0.1s">
          <span class="block mb-2">Fresh Organic Produce</span>
          <span class="bg-gradient-to-r from-yellow-400 via-yellow-300 to-cyan-400 bg-clip-text text-transparent">From Your Community</span>
        </h1>

        <!-- Subheadline -->
        <p [@fadeInUp] class="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light" style="animation-delay: 0.2s">
          Connect directly with local farmers and vendors. Get farm-fresh vegetables and fruits delivered to your doorstep within hours, not days. Support sustainable agriculture while enjoying premium quality.
        </p>

        <!-- Trust Badges -->
        <div [@fadeInUp] class="flex flex-col sm:flex-row gap-8 justify-center items-center mb-16 px-4" style="animation-delay: 0.25s">
          <div class="flex items-center gap-2 text-sm text-gray-400">
            <span class="text-green-400 font-bold">✓</span>
            <span>100% Organic Certified</span>
          </div>
          <div class="hidden sm:block w-px h-6 bg-gray-700"></div>
          <div class="flex items-center gap-2 text-sm text-gray-400">
            <span class="text-green-400 font-bold">✓</span>
            <span>Same-Day Delivery Available</span>
          </div>
          <div class="hidden sm:block w-px h-6 bg-gray-700"></div>
          <div class="flex items-center gap-2 text-sm text-gray-400">
            <span class="text-green-400 font-bold">✓</span>
            <span>Money-Back Guarantee</span>
          </div>
        </div>

        <!-- CTA Buttons -->
        <div [@fadeInUp] class="flex flex-col sm:flex-row gap-4 justify-center mb-20" style="animation-delay: 0.3s">
          <a routerLink="/auth/register" class="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300">
            <span>Get Started Free</span>
            <span class="text-2xl">→</span>
          </a>
          <a routerLink="/customer/search" class="btn-secondary text-lg px-8 py-4 hover:scale-105 transition-all duration-300">
            <span>Explore Vendors</span>
          </a>
        </div>

        <!-- Hero Image/Preview -->
        <div [@fadeIn] class="relative group" style="animation-delay: 0.4s">
          <div class="absolute -inset-1 bg-gradient-to-r from-yellow-600/20 via-cyan-600/20 to-purple-600/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-300 opacity-0 group-hover:opacity-40"></div>
          <div class="glass rounded-3xl border border-gray-700 overflow-hidden p-1 relative">
            <div class="bg-gradient-to-br from-gray-900/80 to-black rounded-3xl aspect-video flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
              <!-- Placeholder marketplace visualization -->
              <div class="absolute inset-0 opacity-20">
                <div class="absolute top-1/4 left-1/4 w-20 h-20 bg-yellow-500 rounded-lg blur-md"></div>
                <div class="absolute bottom-1/3 right-1/4 w-24 h-24 bg-cyan-500 rounded-lg blur-md"></div>
                <div class="absolute top-1/2 right-1/3 w-16 h-16 bg-purple-500 rounded-lg blur-md"></div>
              </div>
              <div class="text-center relative z-10">
                <div class="text-7xl mb-4">🛒</div>
                <p class="text-gray-300 font-semibold">Smart Vendor Marketplace Preview</p>
                <p class="text-gray-500 text-sm mt-2">Browse, order, and support local farmers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`

    <!-- Features Section -->
    <section class="relative py-32 px-4 overflow-hidden">
      <div class="absolute inset-0 z-0">
        <div class="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-yellow-600/5 to-transparent rounded-full blur-3xl"></div>
      </div>
      
      <div class="max-w-6xl mx-auto relative z-10">
        <div class="text-center mb-20">
          <div [@fadeInUp] class="inline-block mb-4 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30">
            <span class="text-sm font-semibold text-yellow-300">Why SabziMitra</span>
          </div>
          <h2 [@fadeInUp] class="text-5xl md:text-6xl font-black text-white mb-6" style="animation-delay: 0.1s">Why Choose SabziMitra</h2>
          <p [@fadeInUp] class="text-xl text-gray-400 max-w-2xl mx-auto" style="animation-delay: 0.15s">We've built the most trusted platform connecting customers directly with premium local farmers</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div [@fadeInUp] class="group relative" style="animation-delay: 0.2s">
            <div class="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-3xl blur opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div class="glass border border-gray-700 rounded-3xl p-8 h-full hover:border-yellow-500/50 transition-all duration-500 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-yellow-500/20 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity"></div>
              <div class="w-20 h-20 rounded-3xl bg-gradient-to-br from-yellow-500/30 via-yellow-500/10 to-transparent flex items-center justify-center text-5xl mb-8 group-hover:scale-125 group-hover:rotate-6 transition-all duration-300 relative z-10">
                🌿
              </div>
              <h3 class="text-3xl font-bold text-white mb-4 relative z-10">100% Organic</h3>
              <p class="text-gray-400 leading-relaxed relative z-10 font-light">All produce is USDA certified organic. Sourced directly from trusted local farms with transparent farming practices.</p>
              <div class="mt-6 pt-6 border-t border-gray-700/50 relative z-10">
                <p class="text-sm text-yellow-400 font-semibold">✓ Certified & Verified</p>
              </div>
            </div>
          </div>

          <!-- Feature 2 -->
          <div [@fadeInUp] class="group relative" style="animation-delay: 0.3s">
            <div class="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-3xl blur opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div class="glass border border-gray-700 rounded-3xl p-8 h-full hover:border-cyan-500/50 transition-all duration-500 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-cyan-500/20 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity"></div>
              <div class="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-500/30 via-cyan-500/10 to-transparent flex items-center justify-center text-5xl mb-8 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 relative z-10">
                ⚡
              </div>
              <h3 class="text-3xl font-bold text-white mb-4 relative z-10">Ultra Fresh</h3>
              <p class="text-gray-400 leading-relaxed relative z-10 font-light">Farm-to-door in just hours. Same-day delivery ensures maximum freshness and nutritional value for your family.</p>
              <div class="mt-6 pt-6 border-t border-gray-700/50 relative z-10">
                <p class="text-sm text-cyan-400 font-semibold">✓ Delivered Same Day</p>
              </div>
            </div>
          </div>

          <!-- Feature 3 -->
          <div [@fadeInUp] class="group relative" style="animation-delay: 0.4s">
            <div class="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent rounded-3xl blur opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div class="glass border border-gray-700 rounded-3xl p-8 h-full hover:border-purple-500/50 transition-all duration-500 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-purple-500/20 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity"></div>
              <div class="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500/30 via-purple-500/10 to-transparent flex items-center justify-center text-5xl mb-8 group-hover:scale-125 group-hover:rotate-6 transition-all duration-300 relative z-10">
                🤝
              </div>
              <h3 class="text-3xl font-bold text-white mb-4 relative z-10">Community Impact</h3>
              <p class="text-gray-400 leading-relaxed relative z-10 font-light">Support local farmers directly. 95% of revenue goes to farmers, helping build sustainable rural economies.</p>
              <div class="mt-6 pt-6 border-t border-gray-700/50 relative z-10">
                <p class="text-sm text-purple-400 font-semibold">✓ Fair Trade Certified</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="relative py-32 px-4 overflow-hidden">
      <div class="absolute inset-0 z-0">
        <div class="absolute top-1/2 -left-96 w-96 h-96 bg-gradient-to-r from-cyan-600/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div class="max-w-6xl mx-auto relative z-10">
        <div class="text-center mb-20">
          <div [@fadeInUp] class="inline-block mb-4 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30">
            <span class="text-sm font-semibold text-cyan-300">Process</span>
          </div>
          <h2 [@fadeInUp] class="text-5xl md:text-6xl font-black text-white mb-6" style="animation-delay: 0.1s">How It Works</h2>
          <p [@fadeInUp] class="text-xl text-gray-400 max-w-2xl mx-auto" style="animation-delay: 0.15s">Get fresh organic produce in just 3 simple steps</p>
        </div>

        <div class="relative">
          <!-- Connector Lines (hidden on mobile) -->
          <div class="hidden md:block absolute top-32 left-1/3 right-1/3 h-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
          
          <div class="grid md:grid-cols-3 gap-8">
            <!-- Step 1 -->
            <div [@fadeInUp] class="relative" style="animation-delay: 0.2s">
              <div class="glass border border-gray-700 rounded-3xl p-8 text-center hover:border-yellow-500/50 transition-all duration-300 group">
                <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center text-white font-black text-2xl border-4 border-gray-900 group-hover:scale-110 transition-transform">
                  1
                </div>
                <div class="pt-8">
                  <div class="text-5xl mb-6">🔍</div>
                  <h3 class="text-2xl font-bold text-white mb-4">Browse Vendors</h3>
                  <p class="text-gray-400 leading-relaxed font-light">Discover local farmers and vendors in your area. Check their inventory, ratings, and specialties in real-time.</p>
                  <div class="mt-6 pt-6 border-t border-gray-700/50">
                    <p class="text-xs text-gray-500">Step 1 of 3</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Step 2 -->
            <div [@fadeInUp] class="relative md:mt-8" style="animation-delay: 0.3s">
              <div class="glass border border-gray-700 rounded-3xl p-8 text-center hover:border-cyan-500/50 transition-all duration-300 group">
                <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center text-white font-black text-2xl border-4 border-gray-900 group-hover:scale-110 transition-transform">
                  2
                </div>
                <div class="pt-8">
                  <div class="text-5xl mb-6">🛒</div>
                  <h3 class="text-2xl font-bold text-white mb-4">Select & Order</h3>
                  <p class="text-gray-400 leading-relaxed font-light">Choose your favorite products. Communicate directly with vendors and place your order with just a few taps.</p>
                  <div class="mt-6 pt-6 border-t border-gray-700/50">
                    <p class="text-xs text-gray-500">Step 2 of 3</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Step 3 -->
            <div [@fadeInUp] class="relative" style="animation-delay: 0.4s">
              <div class="glass border border-gray-700 rounded-3xl p-8 text-center hover:border-purple-500/50 transition-all duration-300 group">
                <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-black text-2xl border-4 border-gray-900 group-hover:scale-110 transition-transform">
                  3
                </div>
                <div class="pt-8">
                  <div class="text-5xl mb-6">🚚</div>
                  <h3 class="text-2xl font-bold text-white mb-4">Get Fresh Daily</h3>
                  <p class="text-gray-400 leading-relaxed font-light">Receive farm-fresh produce at your doorstep. Get SMS updates and enjoy quality guaranteed with our satisfaction promise.</p>
                  <div class="mt-6 pt-6 border-t border-gray-700/50">
                    <p class="text-xs text-gray-500">Step 3 of 3</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="relative py-32 px-4 overflow-hidden">
      <div class="absolute inset-0 z-0">
        <div class="absolute -top-40 right-1/4 w-96 h-96 bg-gradient-to-bl from-yellow-600/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div class="max-w-6xl mx-auto relative z-10">
        <div class="text-center mb-20">
          <div [@fadeInUp] class="inline-block mb-4 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30">
            <span class="text-sm font-semibold text-purple-300">Testimonials</span>
          </div>
          <h2 [@fadeInUp] class="text-5xl md:text-6xl font-black text-white mb-6" style="animation-delay: 0.1s">Loved by Communities</h2>
          <p [@fadeInUp] class="text-xl text-gray-400 max-w-2xl mx-auto" style="animation-delay: 0.15s">Real customers, real results, real impact on local farming</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Testimonial 1 -->
          <div [@fadeInUp] class="group relative" style="animation-delay: 0.2s">
            <div class="glass border border-gray-700 rounded-3xl p-8 h-full hover:border-yellow-500/50 transition-all duration-300 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-yellow-500/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity"></div>
              
              <div class="flex gap-1 mb-6 relative z-10">
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
              </div>
              
              <blockquote class="text-gray-300 mb-8 relative z-10 leading-relaxed">
                <span class="text-3xl text-yellow-400/20">"</span>
                <p class="font-light">The freshest vegetables I&apos;ve ever purchased. It&apos;s genuinely like getting them straight from the farm. My whole family can taste the quality difference.</p>
              </blockquote>
              
              <div class="flex items-center gap-4 pt-6 border-t border-gray-700/50 relative z-10">
                <div class="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 group-hover:scale-110 transition-transform">R</div>
                <div>
                  <p class="font-semibold text-white text-base">Rajesh Kumar</p>
                  <p class="text-sm text-gray-500">Delhi • Verified Customer</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Testimonial 2 -->
          <div [@fadeInUp] class="group relative md:mt-6" style="animation-delay: 0.3s">
            <div class="glass border border-gray-700 rounded-3xl p-8 h-full hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity"></div>
              
              <div class="flex gap-1 mb-6 relative z-10">
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
              </div>
              
              <blockquote class="text-gray-300 mb-8 relative z-10 leading-relaxed">
                <span class="text-3xl text-cyan-400/20">"</span>
                <p class="font-light">Supporting local farmers makes me happy, and I actually save money compared to supermarkets. It&apos;s honestly a win-win for everyone.</p>
              </blockquote>
              
              <div class="flex items-center gap-4 pt-6 border-t border-gray-700/50 relative z-10">
                <div class="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 group-hover:scale-110 transition-transform">P</div>
                <div>
                  <p class="font-semibold text-white text-base">Priya Singh</p>
                  <p class="text-sm text-gray-500">Mumbai • Verified Customer</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Testimonial 3 -->
          <div [@fadeInUp] class="group relative" style="animation-delay: 0.4s">
            <div class="glass border border-gray-700 rounded-3xl p-8 h-full hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity"></div>
              
              <div class="flex gap-1 mb-6 relative z-10">
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
                <span class="text-lg">⭐</span>
              </div>
              
              <blockquote class="text-gray-300 mb-8 relative z-10 leading-relaxed">
                <span class="text-3xl text-purple-400/20">"</span>
                <p class="font-light">The interface is incredibly intuitive and beautiful. Finding vendors near me takes seconds. Best decision I&apos;ve made for my health and community.</p>
              </blockquote>
              
              <div class="flex items-center gap-4 pt-6 border-t border-gray-700/50 relative z-10">
                <div class="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 group-hover:scale-110 transition-transform">A</div>
                <div>
                  <p class="font-semibold text-white text-base">Amit Patel</p>
                  <p class="text-sm text-gray-500">Bangalore • Verified Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Bar -->
        <div [@fadeInUp] class="grid grid-cols-3 gap-8 mt-20 pt-20 border-t border-gray-700/30" style="animation-delay: 0.5s">
          <div class="text-center">
            <p class="text-4xl md:text-5xl font-black bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">50K+</p>
            <p class="text-gray-400 mt-2 font-light">Happy Customers</p>
          </div>
          <div class="text-center">
            <p class="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">500+</p>
            <p class="text-gray-400 mt-2 font-light">Local Farmers</p>
          </div>
          <div class="text-center">
            <p class="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 to-yellow-400 bg-clip-text text-transparent">4.9★</p>
            <p class="text-gray-400 mt-2 font-light">Average Rating</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section class="relative py-32 px-4 overflow-hidden">
      <div class="absolute inset-0 z-0">
        <div class="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-t from-cyan-600/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div class="max-w-6xl mx-auto relative z-10">
        <div class="text-center mb-20">
          <div [@fadeInUp] class="inline-block mb-4 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30">
            <span class="text-sm font-semibold text-yellow-300">Pricing</span>
          </div>
          <h2 [@fadeInUp] class="text-5xl md:text-6xl font-black text-white mb-6" style="animation-delay: 0.1s">Simple, Transparent Pricing</h2>
          <p [@fadeInUp] class="text-xl text-gray-400 max-w-2xl mx-auto" style="animation-delay: 0.15s">Choose the perfect plan for your needs</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 mb-12">
          <!-- Basic Plan -->
          <div [@fadeInUp] class="group relative" style="animation-delay: 0.2s">
            <div class="glass border border-gray-700 rounded-3xl p-8 h-full hover:border-yellow-500/50 transition-all duration-300 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-yellow-500/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity"></div>
              <div class="relative z-10">
                <h3 class="text-2xl font-bold text-white mb-2">For Customers</h3>
                <p class="text-gray-400 mb-8 font-light">Perfect for individuals discovering fresh produce</p>
                <div class="mb-8">
                  <span class="text-5xl font-black text-white">Free</span>
                </div>
                <ul class="space-y-4 mb-10">
                  <li class="flex items-start gap-3 text-gray-300">
                    <span class="text-yellow-400 mt-1">✓</span>
                    <span class="font-light">Browse unlimited vendors and farmers</span>
                  </li>
                  <li class="flex items-start gap-3 text-gray-300">
                    <span class="text-yellow-400 mt-1">✓</span>
                    <span class="font-light">Search by product name or location</span>
                  </li>
                  <li class="flex items-start gap-3 text-gray-300">
                    <span class="text-yellow-400 mt-1">✓</span>
                    <span class="font-light">Direct messaging with vendors</span>
                  </li>
                  <li class="flex items-start gap-3 text-gray-300">
                    <span class="text-yellow-400 mt-1">✓</span>
                    <span class="font-light">Save your favorite vendors</span>
                  </li>
                </ul>
                <a routerLink="/auth/register" class="btn-secondary w-full text-center block">Get Started Free</a>
              </div>
            </div>
          </div>

          <!-- Pro Plan (Featured) -->
          <div [@fadeInUp] class="relative md:scale-105 md:z-20" style="animation-delay: 0.3s">
            <div class="absolute -inset-1 bg-gradient-to-br from-yellow-600/40 via-cyan-600/40 to-transparent rounded-3xl blur-xl opacity-75"></div>
            <div class="glass border-2 border-yellow-500/60 rounded-3xl p-10 relative overflow-hidden group">
              <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-yellow-500 to-cyan-500 rounded-full text-sm font-black text-black">★ RECOMMENDED ★</div>
              <div class="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-yellow-500/20 to-transparent rounded-full blur-2xl"></div>
              
              <div class="relative z-10">
                <h3 class="text-2xl font-bold text-white mb-2">For Vendors</h3>
                <p class="text-gray-300 mb-8 font-light">Perfect for farmers and local businesses</p>
                <div class="mb-8">
                  <span class="text-5xl font-black text-white">₹499</span>
                  <span class="text-gray-400 ml-3 font-light">/month</span>
                </div>
                <ul class="space-y-4 mb-10">
                  <li class="flex items-start gap-3 text-gray-200">
                    <span class="text-cyan-400 mt-1 font-black">✓</span>
                    <span class="font-light">Professional shop profile with photos</span>
                  </li>
                  <li class="flex items-start gap-3 text-gray-200">
                    <span class="text-cyan-400 mt-1 font-black">✓</span>
                    <span class="font-light">Upload and manage inventory</span>
                  </li>
                  <li class="flex items-start gap-3 text-gray-200">
                    <span class="text-cyan-400 mt-1 font-black">✓</span>
                    <span class="font-light">Real-time sales analytics dashboard</span>
                  </li>
                  <li class="flex items-start gap-3 text-gray-200">
                    <span class="text-cyan-400 mt-1 font-black">✓</span>
                    <span class="font-light">Direct customer messaging support</span>
                  </li>
                </ul>
                <a routerLink="/auth/register" class="btn-primary w-full text-center block font-bold">Start Selling Today</a>
              </div>
            </div>
          </div>

          <!-- Enterprise Plan -->
          <div [@fadeInUp] class="group relative" style="animation-delay: 0.4s">
            <div class="glass border border-gray-700 rounded-3xl p-8 h-full hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity"></div>
              <div class="relative z-10">
                <h3 class="text-2xl font-bold text-white mb-2">For Organizations</h3>
                <p class="text-gray-400 mb-8 font-light">White-label solutions for enterprises</p>
                <div class="mb-8">
                  <span class="text-5xl font-black text-white">Custom</span>
                </div>
                <ul class="space-y-4 mb-10">
                  <li class="flex items-start gap-3 text-gray-300">
                    <span class="text-purple-400 mt-1">✓</span>
                    <span class="font-light">Custom branding and white-label</span>
                  </li>
                  <li class="flex items-start gap-3 text-gray-300">
                    <span class="text-purple-400 mt-1">✓</span>
                    <span class="font-light">Advanced API and integrations</span>
                  </li>
                  <li class="flex items-start gap-3 text-gray-300">
                    <span class="text-purple-400 mt-1">✓</span>
                    <span class="font-light">Priority 24/7 support</span>
                  </li>
                  <li class="flex items-start gap-3 text-gray-300">
                    <span class="text-purple-400 mt-1">✓</span>
                    <span class="font-light">Advanced analytics and reporting</span>
                  </li>
                </ul>
                <button class="btn-secondary w-full text-center cursor-pointer">Contact Our Sales Team</button>
              </div>
            </div>
          </div>
        </div>

        <!-- No CC Required -->
        <div [@fadeInUp] class="text-center text-gray-400 font-light" style="animation-delay: 0.5s">
          <p>No credit card required. All plans include 30-day money-back guarantee.</p>
        </div>
      </div>
    </section>

    <!-- Final CTA Section -->
    <section class="relative py-32 px-4 overflow-hidden">
      <div class="absolute inset-0 z-0">
        <div class="absolute -top-96 left-1/4 w-96 h-96 bg-gradient-to-br from-yellow-600/20 to-transparent rounded-full blur-3xl"></div>
        <div class="absolute -bottom-96 right-1/4 w-96 h-96 bg-gradient-to-tl from-cyan-600/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div class="max-w-4xl mx-auto text-center relative z-10">
        <div [@fadeInUp] class="glass border border-gray-700 rounded-3xl p-12 md:p-20 relative overflow-hidden group">
          <div class="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-bl from-yellow-500/30 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
          
          <h2 [@fadeInUp] class="text-5xl md:text-6xl font-black text-white mb-8 relative z-10" style="animation-delay: 0.1s">
            Ready to Transform<br/>Your Food Experience?
          </h2>
          
          <p [@fadeInUp] class="text-xl text-gray-300 mb-12 relative z-10 font-light max-w-3xl mx-auto" style="animation-delay: 0.15s">
            Join over 50,000 customers across India enjoying premium organic produce directly from local farmers. Experience freshness, quality, and community all in one platform.
          </p>
          
          <div [@fadeInUp] class="flex flex-col sm:flex-row gap-4 justify-center relative z-10 mb-8" style="animation-delay: 0.2s">
            <a routerLink="/auth/register" class="btn-primary text-lg px-8 py-4 shadow-lg hover:shadow-2xl transition-all duration-300">
              <span>Start Your Journey</span>
              <span class="text-2xl">→</span>
            </a>
            <a routerLink="/customer/search" class="btn-secondary text-lg px-8 py-4 hover:scale-105 transition-all duration-300">
              <span>Explore Now</span>
            </a>
          </div>

          <!-- Guarantee Badge -->
          <div [@fadeInUp] class="flex justify-center gap-8 pt-8 border-t border-gray-700/50 relative z-10 flex-col sm:flex-row items-center sm:items-start" style="animation-delay: 0.25s">
            <div class="text-center">
              <p class="text-sm text-gray-400 font-light">✓ No Credit Card Required</p>
            </div>
            <div class="hidden sm:block w-px h-6 bg-gray-700"></div>
            <div class="text-center">
              <p class="text-sm text-gray-400 font-light">✓ 30-Day Money Back Guarantee</p>
            </div>
            <div class="hidden sm:block w-px h-6 bg-gray-700"></div>
            <div class="text-center">
              <p class="text-sm text-gray-400 font-light">✓ 24/7 Customer Support</p>
            </div>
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
