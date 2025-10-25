import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from './theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-container">
      <aside class="sidebar">
        <div class="sidebar-header">
          <h1>&#64;digital-mfg/mhi-ui-components</h1>
          <p>Angular Demo</p>
        </div>
        <nav class="sidebar-nav">
          <ul class="nav-links">
            <li><a routerLink="/button" routerLinkActive="active" (click)="scrollToTop()">Button</a></li>
            <li><a routerLink="/modal" routerLinkActive="active" (click)="scrollToTop()">Modal</a></li>
            <li><a routerLink="/pagination" routerLinkActive="active" (click)="scrollToTop()">Pagination</a></li>
            <li><a routerLink="/searchbar" routerLinkActive="active" (click)="scrollToTop()">SearchBar</a></li>
            <li><a routerLink="/formfield" routerLinkActive="active" (click)="scrollToTop()">Form Field</a></li>
            <li><a routerLink="/datefield" routerLinkActive="active" (click)="scrollToTop()">DateField</a></li>
            <li><a routerLink="/toast" routerLinkActive="active" (click)="scrollToTop()">Toast</a></li>
            <li><a routerLink="/datatable" routerLinkActive="active" (click)="scrollToTop()">DataTable</a></li>
            <li><a routerLink="/loading" routerLinkActive="active" (click)="scrollToTop()">Loading</a></li>
            <li><a routerLink="/badge" routerLinkActive="active" (click)="scrollToTop()">Badge</a></li>
            <li><a routerLink="/select" routerLinkActive="active" (click)="scrollToTop()">Select</a></li>
            <li><a routerLink="/textarea" routerLinkActive="active" (click)="scrollToTop()">Textarea</a></li>
            <li><a routerLink="/input" routerLinkActive="active" (click)="scrollToTop()">Input</a></li>
            <li><a routerLink="/dropdown" routerLinkActive="active" (click)="scrollToTop()">Dropdown</a></li>
          </ul>
        </nav>
      </aside>
      
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
    }
    
    .sidebar {
      width: 280px;
      background: #f8f9fa;
      border-right: 1px solid #dee2e6;
      display: flex;
      flex-direction: column;
      position: fixed;
      height: 100vh;
      overflow-y: auto;
    }
    
    .sidebar-header {
      padding: 1.5rem 1rem;
      border-bottom: 1px solid #dee2e6;
    }
    
    .sidebar-header h1 {
      margin: 0 0 0.5rem 0;
      font-size: 1.25rem;
      color: #0055ff;
      font-weight: 600;
    }
    
    .sidebar-header p {
      margin: 0;
      color: #6c757d;
      font-size: 0.875rem;
    }
    
    .sidebar-nav {
      flex: 1;
      padding: 1rem 0;
    }
    
    .nav-links {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    
    .nav-links li {
      margin: 0;
    }
    
    .nav-links a {
      display: block;
      text-decoration: none;
      color: #495057;
      font-weight: 500;
      padding: 0.75rem 1.5rem;
      transition: all 0.2s ease;
      border-left: 3px solid transparent;
    }
    
    .nav-links a:hover {
      background: #e9ecef;
      color: #0055ff;
      border-left-color: #0055ff;
    }
    
    .nav-links a.active {
      background: #e3f2fd;
      color: #0055ff;
      border-left-color: #0055ff;
      font-weight: 600;
    }
    
    .main-content {
      flex: 1;
      margin-left: 280px;
      padding: 2rem;
      background: #ffffff;
    }
    
    @media (max-width: 768px) {
      .sidebar {
        width: 100%;
        position: relative;
        height: auto;
      }
      
      .main-content {
        margin-left: 0;
        padding: 1rem;
      }
      
      .nav-links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        padding: 1rem;
      }
      
      .nav-links li {
        flex: 1;
        min-width: 120px;
      }
      
      .nav-links a {
        text-align: center;
        border-left: none;
        border-bottom: 3px solid transparent;
        padding: 0.5rem 0.75rem;
        font-size: 0.875rem;
      }
      
      .nav-links a:hover,
      .nav-links a.active {
        border-left: none;
        border-bottom-color: #0055ff;
      }
    }
  `]
})
export class AppComponent {
  title = 'angular-demo';

  constructor(private themeService: ThemeService, private router: Router) {
    // Initialize with naked theme on app startup
    this.themeService.setTheme('naked');
  }

  scrollToTop(): void {
    // Scroll to top of the main content area
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Fallback to window scroll if main-content not found
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
