import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast-demo-placeholder',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="demo-container">
      <h2>Toast Demo</h2>
      <p>Toast demo placeholder component. This will be replaced with actual toast examples.</p>
      <div class="placeholder-content">
        <div class="placeholder-card">
          <h3>Default Toast</h3>
          <p>Basic toast notification examples will go here.</p>
        </div>
        <div class="placeholder-card">
          <h3>Toast Variants</h3>
          <p>Success, error, warning, and info toast examples will go here.</p>
        </div>
        <div class="placeholder-card">
          <h3>Toast Positions</h3>
          <p>Different toast positioning examples will go here.</p>
        </div>
        <div class="placeholder-card">
          <h3>Toast with Actions</h3>
          <p>Toast with action buttons examples will go here.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .demo-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .demo-container h2 {
      color: #0055ff;
      margin-bottom: 1rem;
    }
    
    .placeholder-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
    }
    
    .placeholder-card {
      background: #f8f9fa;
      border: 1px solid #dee2e6;
      border-radius: 0.5rem;
      padding: 1.5rem;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    
    .placeholder-card h3 {
      color: #495057;
      margin-bottom: 0.5rem;
    }
    
    .placeholder-card p {
      color: #6c757d;
      margin: 0;
    }
  `]
})
export class ToastDemoPlaceholderComponent {}
