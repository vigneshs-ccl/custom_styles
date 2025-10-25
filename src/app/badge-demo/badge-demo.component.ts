import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { BadgeComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-badge-demo",
  standalone: true,
  imports: [CommonModule, BadgeComponent, DemoHeaderComponent],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="Badge Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components Badge variations"
      >
      </app-demo-header>

      <main class="demo-content">
        <!-- Default Badge -->
        <section class="demo-section">
          <h2>Default Badge</h2>
          <p>Basic badge components with default styling</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-badge label="Default"></tvsm-badge>
            <tvsm-badge label="New"></tvsm-badge>
            <tvsm-badge label="Updated"></tvsm-badge>
          </div>
        </section>

        <!-- Variants -->
        <section class="demo-section">
          <h2>Badge Variants</h2>
          <p>Different badge color variants for various states</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-badge variant="info" label="Info"></tvsm-badge>
            <tvsm-badge variant="success" label="Success"></tvsm-badge>
            <tvsm-badge variant="warning" label="Warning"></tvsm-badge>
            <tvsm-badge variant="error" label="Error"></tvsm-badge>
          </div>
        </section>

        <!-- Sizes -->
        <section class="demo-section">
          <h2>Badge Sizes</h2>
          <p>Different badge sizes for various contexts</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-badge size="sm" label="Small"></tvsm-badge>
            <tvsm-badge size="md" label="Medium"></tvsm-badge>
            <tvsm-badge size="lg" label="Large"></tvsm-badge>
          </div>
        </section>

        <!-- With Icons -->
        <section class="demo-section">
          <h2>Badges with Icons</h2>
          <p>Badge components with icon integration</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-badge label="Premium" icon="★"></tvsm-badge>
            <tvsm-badge
              variant="success"
              label="Verified"
              icon="✓"
            ></tvsm-badge>
            <tvsm-badge variant="warning" label="Alert" icon="⚠"></tvsm-badge>
            <tvsm-badge variant="error" label="Error" icon="✕"></tvsm-badge>
          </div>
        </section>

        <!-- Interactive Example -->
        <section class="demo-section">
          <h2>Interactive Counter Badge</h2>
          <p>Dynamic badge that updates based on user interaction</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-badge variant="info" [count]="counter"></tvsm-badge>
            <button
              (click)="increment()"
              style="padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;"
            >
              Increment Counter
            </button>
          </div>
          <p style="margin-top: 0.5rem; font-size: 0.875rem; color: #666;">
            Click the button to increase the counter displayed in the badge.
          </p>
        </section>

        <!-- Code Examples -->
        <section class="demo-section">
          <h2>Code Examples</h2>
          <div
            style="background: #f8f9fa; padding: 1rem; border-radius: 4px; font-family: monospace; font-size: 0.875rem;"
          >
            <div style="margin-bottom: 1rem;">
              <strong>Basic Badge:</strong><br />
              <code>&lt;tvsm-badge label="Default"&gt;&lt;/tvsm-badge&gt;</code>
            </div>
            <div style="margin-bottom: 1rem;">
              <strong>Badge with Variant:</strong><br />
              <code
                >&lt;tvsm-badge variant="success"
                label="Success"&gt;&lt;/tvsm-badge&gt;</code
              >
            </div>
            <div style="margin-bottom: 1rem;">
              <strong>Badge with Size:</strong><br />
              <code
                >&lt;tvsm-badge size="lg"
                label="Large"&gt;&lt;/tvsm-badge&gt;</code
              >
            </div>
            <div>
              <strong>Interactive Badge:</strong><br />
              <code
                >&lt;tvsm-badge [count]="counter"&gt;&lt;/tvsm-badge&gt;</code
              >
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [
    `
      .demo-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
      }

      .demo-content {
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }

      .demo-section {
        margin-bottom: 2rem;
        padding: 2rem;
      }

      .demo-section h2 {
        color: #495057;
        margin-bottom: 0.5rem;
        font-size: 1.5rem;
      }

      .demo-section p {
        color: #6c757d;
        margin-bottom: 1.5rem;
      }

      section h3 {
        margin: 0 0 1rem 0;
        font-size: 1.25rem;
        font-weight: 600;
        color: #374151;
      }

      button:hover {
        background: #0056b3;
      }

      button:active {
        background: #004085;
      }

      @media (max-width: 768px) {
        .demo-container {
          padding: 1rem;
        }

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
    `,
  ],
})
export class BadgeDemoComponent {
  counter = 0;

  increment() {
    this.counter++;
  }
}
