(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const i of e)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function r(e){const i={};return e.integrity&&(i.integrity=e.integrity),e.referrerPolicy&&(i.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?i.credentials="include":e.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(e){if(e.ep)return;e.ep=!0;const i=r(e);fetch(e.href,i)}})();function d(){return`
    <header>
      <div class="header-content">
        <div class="logo">Digital<span>.</span></div>
        <nav class="nav-menu">
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonials">Testimonials</a>
        </nav>
        <a href="#contact" class="nav-cta">Get Started</a>
      </div>
    </header>

    <main>
      <!-- HERO SECTION -->
      <section class="hero">
        <div class="wrap hero-content">
          <h1>Build Your Digital Presence With <span>Confidence</span></h1>
          <p>Professional web solutions designed to elevate your business. From stunning landing pages to full-featured e-commerce platforms, we create digital experiences that convert visitors into customers.</p>
          <div class="cta-group">
            <a href="#contact" class="btn btn-primary">Get Free Consultation</a>
            <a href="#" class="btn btn-secondary">View Case Studies</a>
          </div>
          <p class="cta-note">✓ Free consultation • ✓ No credit card required • ✓ Response within 24 hours</p>
        </div>
      </section>

      <!-- TRUST METRICS -->
      <section class="trust-section">
        <div class="trust-content">
          <div class="trust-item">
            <h3>150+</h3>
            <p>Happy Clients</p>
          </div>
          <div class="trust-item">
            <h3>8+</h3>
            <p>Years Experience</p>
          </div>
          <div class="trust-item">
            <h3>95%</h3>
            <p>Client Satisfaction</p>
          </div>
          <div class="trust-item">
            <h3>24/7</h3>
            <p>Support Available</p>
          </div>
        </div>
      </section>

      <!-- SERVICES SECTION -->
      <section id="services" class="services">
        <div class="wrap">
          <div class="section-header center">
            <p>OUR SERVICES</p>
            <h2>What We Offer</h2>
          </div>
          <div class="grid">
            <div class="card">
              <span class="card-icon">🎨</span>
              <h3>Custom Web Design</h3>
              <p>Beautiful, modern websites tailored to your brand identity. Pixel-perfect designs that engage users and reflect your business values with premium aesthetics.</p>
            </div>
            <div class="card">
              <span class="card-icon">🚀</span>
              <h3>High-Converting Landing Pages</h3>
              <p>Optimized landing pages designed to maximize conversions. Every element is strategically placed to guide visitors toward your desired action.</p>
            </div>
            <div class="card">
              <span class="card-icon">🛍️</span>
              <h3>E-Commerce Solutions</h3>
              <p>Fully functional online stores with secure payment processing. Complete inventory management and seamless shopping experiences for your customers.</p>
            </div>
            <div class="card">
              <span class="card-icon">⚡</span>
              <h3>Performance Optimization</h3>
              <p>Lightning-fast websites optimized for search engines. We ensure your site loads in seconds and ranks high on Google for maximum visibility.</p>
            </div>
            <div class="card">
              <span class="card-icon">📱</span>
              <h3>Mobile-First Development</h3>
              <p>Responsive designs that work flawlessly on all devices. Your website looks stunning whether viewed on smartphones, tablets, or desktops.</p>
            </div>
            <div class="card">
              <span class="card-icon">🔧</span>
              <h3>Maintenance & Support</h3>
              <p>Ongoing support and updates to keep your website secure and running smoothly. We handle updates, backups, and technical issues so you don't have to.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- PROCESS SECTION -->
      <section id="process" class="process">
        <div class="wrap">
          <div class="section-header center">
            <p>OUR PROCESS</p>
            <h2>How We Work</h2>
          </div>
          <div class="steps">
            <div class="step">
              <div class="step-number">01</div>
              <h4>Discovery & Strategy</h4>
              <p>We begin by understanding your business goals, target audience, and unique needs. Our team conducts thorough research to develop a winning strategy.</p>
            </div>
            <div class="step">
              <div class="step-number">02</div>
              <h4>Design & Prototyping</h4>
              <p>Our designers create stunning mockups and prototypes. We iterate based on your feedback to ensure the design exceeds expectations.</p>
            </div>
            <div class="step">
              <div class="step-number">03</div>
              <h4>Development & Build</h4>
              <p>Expert developers bring the design to life using cutting-edge technologies. We focus on clean code, performance, and scalability.</p>
            </div>
            <div class="step">
              <div class="step-number">04</div>
              <h4>Testing & Launch</h4>
              <p>Comprehensive testing across all devices and browsers. We ensure everything works perfectly before launch and provide 24/7 support afterward.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- FEATURES SECTION -->
      <section class="features">
        <div class="wrap">
          <div class="features-content">
            <div class="features-text">
              <h2>Why Choose Us</h2>
              <p>We're not just developers – we're strategic partners invested in your success. With 8+ years of experience and a portfolio of successful projects, we deliver results that matter.</p>
              <ul class="features-list">
                <li>Custom solutions built for your specific needs</li>
                <li>SEO-optimized for maximum organic visibility</li>
                <li>Mobile-first responsive design approach</li>
                <li>Fast, secure, and scalable architecture</li>
                <li>Transparent communication throughout</li>
                <li>Long-term support and maintenance included</li>
              </ul>
            </div>
            <div class="features-image">
              <div class="feature-demo">
                <div style="font-size: 3rem; margin-bottom: 1rem;">💻</div>
                <h4>Premium Code</h4>
                <p>Clean, maintainable code written by professionals</p>
              </div>
              <div class="feature-demo">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🔒</div>
                <h4>Enterprise Security</h4>
                <p>SSL, backups, and security best practices included</p>
              </div>
              <div class="feature-demo">
                <div style="font-size: 3rem; margin-bottom: 1rem;">📊</div>
                <h4>Analytics Ready</h4>
                <p>Built-in tracking and insights for your business</p>
              </div>
              <div class="feature-demo">
                <div style="font-size: 3rem; margin-bottom: 1rem;">⚡</div>
                <h4>Lightning Speed</h4>
                <p>Optimized performance for better conversions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- PRICING SECTION -->
      <section id="pricing" class="pricing">
        <div class="wrap">
          <div class="section-header center">
            <p>TRANSPARENT PRICING</p>
            <h2>Choose Your Plan</h2>
          </div>
          <div class="pricing-grid">
            <div class="pricing-card">
              <span class="pricing-tag">Popular</span>
              <h3>Starter</h3>
              <div class="pricing-price">₹10,000<span>/project</span></div>
              <p>Perfect for small businesses starting their online presence.</p>
              <ul class="pricing-features">
                <li>5-8 Page Website</li>
                <li>Responsive Design</li>
                <li>SEO Optimization</li>
                <li>Contact Forms</li>
                <li>2 Rounds of Revisions</li>
                <li>30-Day Support</li>
              </ul>
              <button class="btn btn-primary" style="width: 100%; margin-top: 2rem;">Get Started</button>
            </div>
            <div class="pricing-card featured">
              <span class="pricing-tag">BEST VALUE</span>
              <h3>Professional</h3>
              <div class="pricing-price">₹22,000<span>/project</span></div>
              <p>Comprehensive solution for growing businesses.</p>
              <ul class="pricing-features">
                <li>12-20 Page Website</li>
                <li>Advanced SEO</li>
                <li>CMS Integration</li>
                <li>Blog Setup</li>
                <li>Unlimited Revisions</li>
                <li>90-Day Support</li>
                <li>Performance Optimization</li>
              </ul>
              <button class="btn btn-primary" style="width: 100%; margin-top: 2rem;">Get Started</button>
            </div>
            <div class="pricing-card">
              <span class="pricing-tag">Enterprise</span>
              <h3>E-Commerce</h3>
              <div class="pricing-price">₹55,000<span>/project</span></div>
              <p>Full-featured online store for maximum sales.</p>
              <ul class="pricing-features">
                <li>Unlimited Pages</li>
                <li>Shopping Cart</li>
                <li>Payment Gateway</li>
                <li>Inventory Management</li>
                <li>Email Marketing</li>
                <li>6-Month Support</li>
                <li>Advanced Analytics</li>
              </ul>
              <button class="btn btn-primary" style="width: 100%; margin-top: 2rem;">Get Started</button>
            </div>
          </div>
        </div>
      </section>

      <!-- TESTIMONIALS SECTION -->
      <section id="testimonials" class="testimonials">
        <div class="wrap">
          <div class="section-header center">
            <p>CLIENT TESTIMONIALS</p>
            <h2>What Our Clients Say</h2>
          </div>
          <div class="testimonials-grid">
            <div class="testimonial">
              <div class="stars">★★★★★</div>
              <p>"The team delivered our website ahead of schedule and exceeded our expectations. It's sleek, fast, and our conversion rate increased by 45% immediately."</p>
              <div class="testimonial-author">
                <div class="author-avatar">JT</div>
                <div class="author-info">
                  <h4>James Thompson</h4>
                  <p>CEO, Tech Innovations Inc.</p>
                </div>
              </div>
            </div>
            <div class="testimonial">
              <div class="stars">★★★★★</div>
              <p>"Professional, responsive, and incredibly knowledgeable. They understood our vision perfectly and turned it into reality. Highly recommended!"</p>
              <div class="testimonial-author">
                <div class="author-avatar">SR</div>
                <div class="author-info">
                  <h4>Sarah Rodriguez</h4>
                  <p>Founder, Creative Agency</p>
                </div>
              </div>
            </div>
            <div class="testimonial">
              <div class="stars">★★★★★</div>
              <p>"Amazing work! Our e-commerce platform is now generating $50K+ monthly. The support team is outstanding and always available when we need them."</p>
              <div class="testimonial-author">
                <div class="author-avatar">MP</div>
                <div class="author-info">
                  <h4>Michael Park</h4>
                  <p>Founder, Style & Substance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA SECTION -->
      <section class="cta-section">
        <div class="wrap center">
          <h2>Ready to Transform Your Online Presence?</h2>
          <p>Join 150+ happy clients who've already elevated their business with our digital solutions. Get started with a free consultation today.</p>
          <a href="#contact" class="btn" style="background: #0f172a; color: #0ea5e9; margin-top: 1.5rem;">Schedule Your Free Consultation</a>
        </div>
      </section>

      <!-- CONTACT SECTION -->
      <section id="contact" class="contact">
        <div class="contact-wrapper">
          <div class="contact-header">
            <h2>Let's Build Something Great</h2>
            <p>Fill out the form below and our team will get back to you within 24 hours with a personalized proposal.</p>
          </div>
          
          <form id="quoteForm">
            <div class="form-grid">
              <div class="form-group">
                <label for="name">Full Name</label>
                <input id="name" type="text" placeholder="John Doe" required />
              </div>
              <div class="form-group">
                <label for="email">Email Address</label>
                <input id="email" type="email" placeholder="john@example.com" required />
              </div>
              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
              </div>
              <div class="form-group">
                <label for="company">Company Name</label>
                <input id="company" type="text" placeholder="Your Company" />
              </div>
              <div class="form-group full">
                <label for="project">Tell Us About Your Project</label>
                <textarea id="project" placeholder="Describe your project, goals, and timeline..." required></textarea>
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn-submit">Send My Request</button>
            </div>
          </form>

          <div id="status" class="form-status"></div>
        </div>
      </section>
    </main>

    <!-- FOOTER -->
    <footer>
      <div class="footer-content">
        <div class="footer-section">
          <h4>Digital.</h4>
          <p>Professional web development and design services for businesses of all sizes. Let's create something amazing together.</p>
        </div>
        <div class="footer-section">
          <h4>Services</h4>
          <ul class="footer-links">
            <li><a href="#services">Web Design</a></li>
            <li><a href="#services">Web Development</a></li>
            <li><a href="#services">E-Commerce</a></li>
            <li><a href="#services">SEO Services</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Company</h4>
          <ul class="footer-links">
            <li><a href="#services">Our Team</a></li>
            <li><a href="#testimonials">Case Studies</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Connect With Us</h4>
          <p>Follow us on social media for web design tips and industry insights.</p>
          <div class="social-links">
            <a href="#" title="LinkedIn">in</a>
            <a href="#" title="Twitter">𝕏</a>
            <a href="#" title="Facebook">f</a>
            <a href="#" title="Instagram">📷</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 Digital. All rights reserved. | <a href="#" style="color: rgba(255,255,255,0.6);">Privacy Policy</a> | <a href="#" style="color: rgba(255,255,255,0.6);">Terms of Service</a></p>
      </div>
    </footer>
  `}const c=document.getElementById("app");if(!c)throw new Error("Root container not found");c.innerHTML=d();const o=document.getElementById("quoteForm"),a=document.getElementById("status");o&&o.addEventListener("submit",async t=>{t.preventDefault(),new FormData(o);const s={name:document.getElementById("name")?.value,email:document.getElementById("email")?.value,phone:document.getElementById("phone")?.value,company:document.getElementById("company")?.value,project:document.getElementById("project")?.value};try{localStorage.setItem("lastFormSubmission",JSON.stringify(s)),a.textContent="✓ Thank you! We'll be in touch within 24 hours.",a.classList.add("success"),a.classList.remove("error"),o.reset(),setTimeout(()=>{a.textContent="",a.classList.remove("success")},5e3)}catch{a.textContent="✗ Something went wrong. Please try again.",a.classList.add("error"),a.classList.remove("success")}});document.querySelectorAll('a[href^="#"]').forEach(t=>{t.addEventListener("click",function(s){const r=this.getAttribute("href");if(r&&r!=="#"){s.preventDefault();const n=document.querySelector(r);n&&n.scrollIntoView({behavior:"smooth"})}})});const p={threshold:.1,rootMargin:"0px 0px -50px 0px"},u=new IntersectionObserver(t=>{t.forEach(s=>{s.isIntersecting&&s.target.classList.add("animate-in")})},p);document.querySelectorAll(".card, .testimonial, .step").forEach(t=>{u.observe(t)});
