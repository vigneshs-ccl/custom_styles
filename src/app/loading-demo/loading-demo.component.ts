import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { LoadingComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-loading-demo",
  standalone: true,
  imports: [CommonModule, LoadingComponent, DemoHeaderComponent],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="Loading Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components Loading variations"
      >
      </app-demo-header>

      <!-- Default Loading Spinner -->
      <section class="demo-section">
        <h2>Default Loading Spinner</h2>
        <p>Basic loading spinner with default settings.</p>
        @if (isLoading) {
        <tvsm-loading></tvsm-loading>
        }
        <div class="demo-controls">
          <button (click)="toggleLoading()" class="toggle-btn">
            {{ isLoading ? "Hide Loading" : "Show Loading" }}
          </button>
        </div>
      </section>

      <!-- Loading Spinner with Different Sizes -->
      <section class="demo-section">
        <h2>Loading Spinner with Different Sizes</h2>
        <p>Loading spinners in small, medium, and large sizes.</p>
        <div class="size-demo">
          <div class="size-item">
            <h4>Small (sm)</h4>
            @if (isLoading) {
            <tvsm-loading size="sm"></tvsm-loading>
            }
          </div>
          <div class="size-item">
            <h4>Medium (md)</h4>
            @if (isLoading) {
            <tvsm-loading size="md"></tvsm-loading>
            }
          </div>
          <div class="size-item">
            <h4>Large (lg)</h4>
            @if (isLoading) {
            <tvsm-loading size="lg"></tvsm-loading>
            }
          </div>
        </div>
        <div class="demo-controls">
          <button (click)="toggleLoading()" class="toggle-btn">
            {{ isLoading ? "Hide Loading" : "Show Loading" }}
          </button>
        </div>
      </section>

      <!-- Loading Variants -->
      <section class="demo-section">
        <h2>Loading Variants</h2>
        <p>Different loading animation styles: spinner, bar, and pulse.</p>
        <div class="variant-demo">
          <div class="variant-item">
            <h4>Spinner</h4>
            @if (isLoading) {
            <tvsm-loading variant="spinner"></tvsm-loading>
            }
          </div>
          <div class="variant-item">
            <h4>Progress Bar</h4>
            @if (isLoading) {
            <tvsm-loading variant="bar"></tvsm-loading>
            }
          </div>
          <div class="variant-item">
            <h4>Pulse</h4>
            @if (isLoading) {
            <tvsm-loading variant="pulse"></tvsm-loading>
            }
          </div>
        </div>
        <div class="demo-controls">
          <button (click)="toggleLoading()" class="toggle-btn">
            {{ isLoading ? "Hide Loading" : "Show Loading" }}
          </button>
        </div>
      </section>

      <!-- Loading with Overlay -->
      <section class="demo-section">
        <h2>Loading with Overlay</h2>
        <p>Loading spinner with overlay effect over content.</p>
        <div
          class="overlay-demo"
          style="position: relative; height: 200px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 8px; padding: 2rem;"
        >
          <div class="content">
            <h4>Sample Content</h4>
            <p>
              This is some sample content that would be covered by the loading
              overlay.
            </p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
          @if (isLoading) {
          <div
            class="loading-overlay"
            style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(255, 255, 255, 0.9); display: flex; align-items: center; justify-content: center; border-radius: 8px;"
          >
            <tvsm-loading size="lg"></tvsm-loading>
          </div>
          }
        </div>
        <div class="demo-controls">
          <button (click)="toggleLoading()" class="toggle-btn">
            {{ isLoading ? "Hide Loading" : "Show Loading" }}
          </button>
        </div>
      </section>

      <!-- Loading Inline with Text -->
      <section class="demo-section">
        <h2>Loading Inline with Text</h2>
        <p>Loading spinner displayed inline with text content.</p>
        <div class="inline-demo">
          @if (isLoading) {
          <div
            class="inline-loading"
            style="display: flex; align-items: center; gap: 0.5rem;"
          >
            <tvsm-loading size="sm"></tvsm-loading>
            <span>Loading data...</span>
          </div>
          } @else {
          <div
            class="loaded-content"
            style="display: flex; align-items: center; gap: 0.5rem;"
          >
            <span style="color: #16a34a;">✓</span>
            <span>Data loaded successfully!</span>
          </div>
          }
        </div>
        <div class="demo-controls">
          <button (click)="toggleLoading()" class="toggle-btn">
            {{ isLoading ? "Hide Loading" : "Show Loading" }}
          </button>
        </div>
      </section>

      <!-- Interactive Demo -->
      <section class="demo-section">
        <h2>Interactive Demo</h2>
        <p>Control loading states and see different combinations.</p>
        <div class="interactive-demo">
          <div class="controls">
            <button (click)="toggleLoading()" class="toggle-btn">
              {{ isLoading ? "Stop Loading" : "Start Loading" }}
            </button>
            <div class="status">
              <strong>Status:</strong> {{ isLoading ? "Loading..." : "Ready" }}
            </div>
          </div>
          <div
            class="demo-area"
            style="min-height: 100px; padding: 1rem; background: #f8f9fa; border-radius: 8px; margin-top: 1rem;"
          >
            @if (isLoading) {
            <div style="text-align: center;">
              <tvsm-loading size="md"></tvsm-loading>
              <p style="margin-top: 1rem; color: #666;">
                Please wait while we process your request...
              </p>
            </div>
            } @else {
            <div style="text-align: center;">
              <p style="color: #16a34a; font-weight: 500;">
                ✓ All done! Your data is ready.
              </p>
            </div>
            }
          </div>
        </div>
      </section>

      <!-- Code Examples -->
      <section class="demo-section">
        <h2>Code Examples</h2>
        <div class="code-example">
          <h4>Basic Usage</h4>
          <pre><code>&lt;tvsm-loading&gt;&lt;/tvsm-loading&gt;</code></pre>
        </div>
        <div class="code-example">
          <h4>With Size</h4>
          <pre><code>&lt;tvsm-loading size="lg"&gt;&lt;/tvsm-loading&gt;</code></pre>
        </div>
        <div class="code-example">
          <h4>With Variant</h4>
          <pre><code>&lt;tvsm-loading variant="pulse"&gt;&lt;/tvsm-loading&gt;</code></pre>
        </div>
        <div class="code-example">
          <h4>Conditional Rendering</h4>
          <pre><code>@if (isLoading) {
  &lt;tvsm-loading&gt;&lt;/tvsm-loading&gt;
}</code></pre>
        </div>
      </section>
    </div>
  `,
  styles: [
    `
      .demo-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
          sans-serif;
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

      section {
        margin-bottom: 2rem;
      }

      h3 {
        margin: 0 0 1rem 0;
        font-size: 1.5rem;
        font-weight: 600;
        color: #1f2937;
      }

      h4 {
        margin: 0 0 0.5rem 0;
        font-size: 1rem;
        font-weight: 500;
        color: #374151;
      }

      p {
        margin: 0 0 1rem 0;
        color: #6b7280;
        line-height: 1.6;
      }

      .size-demo {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 2rem;
        margin: 1rem 0;
      }

      .size-item {
        text-align: center;
        padding: 1rem;
        background: #f9fafb;
        border-radius: 8px;
        border: 1px solid #e5e7eb;
      }

      .variant-demo {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 2rem;
        margin: 1rem 0;
      }

      .variant-item {
        text-align: center;
        padding: 1rem;
        background: #f9fafb;
        border-radius: 8px;
        border: 1px solid #e5e7eb;
      }

      .demo-controls {
        margin-top: 1rem;
      }

      .toggle-btn {
        background: #3b82f6;
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 6px;
        font-weight: 500;
        cursor: pointer;
        transition: background-color 0.2s;
      }

      .toggle-btn:hover {
        background: #2563eb;
      }

      .toggle-btn:active {
        background: #1d4ed8;
      }

      .inline-demo {
        padding: 1rem;
        background: #f9fafb;
        border-radius: 8px;
        border: 1px solid #e5e7eb;
      }

      .interactive-demo .controls {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
      }

      .status {
        padding: 0.5rem 1rem;
        background: #f3f4f6;
        border-radius: 6px;
        font-size: 0.875rem;
      }

      .code-example {
        margin: 1.5rem 0;
      }

      .code-example h4 {
        margin-bottom: 0.5rem;
        font-size: 0.875rem;
        font-weight: 600;
        color: #374151;
      }

      .code-example pre {
        background: #f8f9fa;
        border: 1px solid #e9ecef;
        border-radius: 4px;
        padding: 1rem;
        overflow-x: auto;
        margin: 0.5rem 0;
      }

      .code-example code {
        font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
        font-size: 0.9rem;
        color: #495057;
      }

      @media (max-width: 768px) {
        .demo-container {
          padding: 1rem;
        }

        .header-content {
          flex-direction: column;
          align-items: flex-start;
        }

        .theme-selector {
          align-self: flex-end;
        }

        .size-demo,
        .variant-demo {
          grid-template-columns: 1fr;
        }

        .interactive-demo .controls {
          flex-direction: column;
          align-items: flex-start;
        }
      }
    `,
  ],
})
export class LoadingDemoComponent {
  isLoading = true;

  toggleLoading() {
    this.isLoading = !this.isLoading;
  }
}
