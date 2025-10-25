import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../theme.service';

@Component({
  selector: 'app-demo-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="demo-header">
      <div class="header-content">
        <div class="header-text">
          <h1>{{ title }}</h1>
          <p>{{ description }}</p>
        </div>
        <div class="theme-selector">
          <label for="theme-select">Theme:</label>
          <select id="theme-select" (change)="onThemeChange($event)">
            <option value="naked">Naked</option>
            <option value="brandA">Brand A</option>
            <option value="consumer">Consumer</option>
          </select>
          <div class="theme-debug">
            <small>Primary: {{ getPrimaryColor() }}</small>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .demo-header {
      margin-bottom: 3rem;
      padding-bottom: 2rem;
      border-bottom: 2px solid #e9ecef;
    }
    
    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    .header-text {
      text-align: left;
      flex: 1;
    }
    
    .header-text h1 {
      color: #0055ff;
      margin-bottom: 0.5rem;
      font-size: 2.5rem;
    }
    
    .header-text p {
      margin: 0;
      color: #6c757d;
      font-size: 1.1rem;
    }
    
    .theme-selector {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .theme-selector label {
      font-weight: 500;
      color: #495057;
    }
    
    .theme-selector select {
      padding: 0.5rem;
      border: 1px solid #dee2e6;
      border-radius: 0.375rem;
      background: white;
      color: #495057;
      font-size: 0.9rem;
    }
    
    .theme-selector select:focus {
      outline: none;
      border-color: #0055ff;
      box-shadow: 0 0 0 2px rgba(0, 85, 255, 0.1);
    }
    
    .theme-debug {
      margin-top: 0.25rem;
      font-size: 0.75rem;
      color: #6c757d;
    }
    
    @media (max-width: 768px) {
      .header-content {
        flex-direction: column;
        text-align: center;
      }
      
      .header-text {
        order: 2;
      }
      
      .theme-selector {
        order: 1;
        margin-bottom: 1rem;
      }
    }
  `]
})
export class DemoHeaderComponent {
  @Input() title: string = '';
  @Input() description: string = '';

  constructor(private themeService: ThemeService) {
    // Initialize with naked theme on component load
    this.themeService.setTheme('naked').then(() => {
      console.log('Initial theme (naked) applied');
    });
  }

  async onThemeChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const selectedTheme = target.value as 'naked' | 'brandA' | 'consumer';
    console.log(`Switching to theme: ${selectedTheme}`);
    await this.themeService.setTheme(selectedTheme);
    console.log(`Theme switch completed: ${selectedTheme}`);
  }

  getPrimaryColor(): string {
    if (typeof window !== 'undefined') {
      return getComputedStyle(document.documentElement).getPropertyValue('--color-primary-default') || 'not set';
    }
    return 'loading...';
  }
}
