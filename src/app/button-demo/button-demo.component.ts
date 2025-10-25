import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ButtonComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-button-demo",
  standalone: true,
  imports: [CommonModule, ButtonComponent, DemoHeaderComponent],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="Button Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components Button variations"
      >
      </app-demo-header>

      <!-- Variants Section -->
      <section class="demo-section">
        <h2>Button Variants</h2>
        <p>Different button styles for various use cases</p>
        <div class="button-group">
          <tvsm-button variant="primary" (clicked)="onButtonClick('Primary')">
            Primary Button
          </tvsm-button>

          <tvsm-button
            variant="secondary"
            (clicked)="onButtonClick('Secondary')"
          >
            Secondary Button
          </tvsm-button>

          <tvsm-button variant="tertiary" (clicked)="onButtonClick('Tertiary')">
            Tertiary Button
          </tvsm-button>

          <tvsm-button
            variant="destructive"
            (clicked)="onButtonClick('Destructive')"
          >
            Destructive Button
          </tvsm-button>
        </div>
      </section>

      <!-- Outline Variants Section -->
      <section class="demo-section">
        <h2>Outline Variants</h2>
        <p>Same variants rendered with an outline appearance</p>
        <div class="button-group">
          <tvsm-button
            variant="primary"
            appearance="outline"
            (clicked)="onButtonClick('Primary Outline')"
          >
            Primary Outline
          </tvsm-button>

          <tvsm-button
            variant="secondary"
            appearance="outline"
            (clicked)="onButtonClick('Secondary Outline')"
          >
            Secondary Outline
          </tvsm-button>

          <tvsm-button
            variant="tertiary"
            appearance="outline"
            (clicked)="onButtonClick('Tertiary Outline')"
          >
            Tertiary Outline
          </tvsm-button>

          <tvsm-button
            variant="destructive"
            appearance="outline"
            (clicked)="onButtonClick('Destructive Outline')"
          >
            Destructive Outline
          </tvsm-button>
        </div>
      </section>

      <!-- Sizes Section -->
      <section class="demo-section">
        <h2>Button Sizes</h2>
        <p>Different button sizes for various contexts</p>
        <div class="button-group">
          <tvsm-button
            variant="primary"
            size="sm"
            (clicked)="onButtonClick('Small')"
          >
            Small Button
          </tvsm-button>

          <tvsm-button
            variant="primary"
            size="md"
            (clicked)="onButtonClick('Medium')"
          >
            Medium Button
          </tvsm-button>

          <tvsm-button
            variant="primary"
            size="lg"
            (clicked)="onButtonClick('Large')"
          >
            Large Button
          </tvsm-button>
        </div>
      </section>

      <!-- Shapes Section -->
      <section class="demo-section">
        <h2>Button Shapes</h2>
        <p>Control the corner radius: square, rounded, or pill (oval)</p>
        <div class="button-group">
          <tvsm-button
            variant="primary"
            shape="square"
            (clicked)="onButtonClick('Square')"
          >
            Square
          </tvsm-button>

          <tvsm-button
            variant="primary"
            shape="rounded"
            (clicked)="onButtonClick('Rounded')"
          >
            Rounded
          </tvsm-button>

          <tvsm-button
            variant="primary"
            shape="pill"
            (clicked)="onButtonClick('Pill')"
          >
            Pill
          </tvsm-button>
        </div>
      </section>

      <!-- States Section -->
      <section class="demo-section">
        <h2>Button States</h2>
        <p>Different button states and interactions</p>
        <div class="button-group">
          <tvsm-button variant="primary" (clicked)="onButtonClick('Default')">
            Default State
          </tvsm-button>

          <tvsm-button
            variant="primary"
            [disabled]="true"
            (clicked)="onButtonClick('Disabled')"
          >
            Disabled State
          </tvsm-button>

          <tvsm-button
            variant="primary"
            [loading]="isLoading"
            (clicked)="onButtonClick('Loading')"
          >
            Loading State
          </tvsm-button>
        </div>

        <div class="demo-controls">
          <button class="control-button" (click)="toggleLoading()">
            {{ isLoading ? "Stop Loading" : "Start Loading" }}
          </button>
        </div>
      </section>

      <!-- All Variants with All Sizes -->
      <section class="demo-section">
        <h2>Complete Matrix</h2>
        <p>All variants combined with all sizes</p>
        <div class="matrix-container">
          @for (variant of variants; track variant) {
          <div class="matrix-row">
            <h3>{{ variant | titlecase }}</h3>
            <div class="button-group">
              @for (size of sizes; track size) {
              <tvsm-button
                [variant]="variant"
                [size]="size"
                (clicked)="onButtonClick(variant + ' ' + size)"
              >
                {{ variant | titlecase }} {{ size.toUpperCase() }}
              </tvsm-button>
              }
            </div>
          </div>
          }
        </div>
      </section>

      <!-- Interactive Demo -->
      <section class="demo-section">
        <h2>Interactive Demo</h2>
        <p>Test button interactions and see click events</p>
        <div class="interactive-demo">
          <div class="button-group">
            <tvsm-button variant="primary" (clicked)="incrementCounter()">
              Click Counter
            </tvsm-button>

            <tvsm-button variant="secondary" (clicked)="resetCounter()">
              Reset Counter
            </tvsm-button>
          </div>

          <div class="demo-output">
            <p><strong>Click Count:</strong> {{ clickCount }}</p>
            <p><strong>Last Clicked:</strong> {{ lastClicked || "None" }}</p>
          </div>
        </div>
      </section>

      <!-- Code Examples -->
      <section class="demo-section">
        <h2>Code Examples</h2>
        <div class="code-examples">
          <div class="code-block">
            <h3>Basic Usage</h3>
            <pre><code>&lt;tvsm-button 
  variant="primary" 
  (clicked)="onClick()"&gt;
  Click Me
&lt;/tvsm-button&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>With Size and State</h3>
            <pre><code>&lt;tvsm-button 
  variant="secondary" 
  size="lg"
  [disabled]="isDisabled"
  [loading]="isLoading"
  (clicked)="onClick()"&gt;
  Advanced Button
&lt;/tvsm-button&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Outline Appearance</h3>
            <pre><code>&lt;tvsm-button 
  variant="primary" 
  appearance="outline"
  (clicked)="onClick()"&gt;
  Primary Outline
&lt;/tvsm-button&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Shapes</h3>
            <pre><code>&lt;tvsm-button variant="primary" shape="square"&gt;Square&lt;/tvsm-button&gt;
&lt;tvsm-button variant="primary" shape="rounded"&gt;Rounded&lt;/tvsm-button&gt;
&lt;tvsm-button variant="primary" shape="pill"&gt;Pill&lt;/tvsm-button&gt;</code></pre>
          </div>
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

      .button-group {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
        align-items: center;
      }

      .demo-controls {
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid #dee2e6;
      }

      .control-button {
        background: #6c757d;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 0.375rem;
        cursor: pointer;
        font-size: 0.9rem;
        transition: background-color 0.2s ease;
      }

      .control-button:hover {
        background: #5a6268;
      }

      .matrix-container {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .matrix-row h3 {
        color: #495057;
        margin-bottom: 0.5rem;
        font-size: 1.1rem;
        min-width: 120px;
      }

      .interactive-demo {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .demo-output {
        background: #e9ecef;
        padding: 1rem;
        border-radius: 0.375rem;
        border: 1px solid #ced4da;
      }

      .demo-output p {
        margin: 0.5rem 0;
        color: #495057;
      }

      .code-examples {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
      }

      .code-block {
        background: #2d3748;
        color: #e2e8f0;
        padding: 1.5rem;
        border-radius: 0.5rem;
        overflow-x: auto;
      }

      .code-block h3 {
        color: #90cdf4;
        margin-bottom: 1rem;
        font-size: 1rem;
      }

      .code-block pre {
        margin: 0;
        font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo,
          Courier, monospace;
        font-size: 0.9rem;
        line-height: 1.5;
      }

      .code-block code {
        color: #e2e8f0;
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

        .demo-section {
          padding: 1.5rem;
        }

        .button-group {
          flex-direction: column;
          align-items: stretch;
        }

        .matrix-row {
          text-align: center;
        }

        .interactive-demo {
          text-align: center;
        }
      }
    `,
  ],
})
export class ButtonDemoComponent {
  // Data for matrix demo
  variants: ("primary" | "secondary" | "tertiary" | "destructive")[] = [
    "primary",
    "secondary",
    "tertiary",
    "destructive",
  ];
  sizes: ("sm" | "md" | "lg")[] = ["sm", "md", "lg"];

  // Interactive demo state
  clickCount = 0;
  lastClicked = "";
  isLoading = false;

  onButtonClick(buttonType: string) {
    this.lastClicked = buttonType;
    console.log(`Button clicked: ${buttonType}`);
  }

  toggleLoading() {
    this.isLoading = !this.isLoading;
  }

  incrementCounter() {
    this.clickCount++;
    this.lastClicked = "Counter Button";
  }

  resetCounter() {
    this.clickCount = 0;
    this.lastClicked = "Reset Button";
  }
}
