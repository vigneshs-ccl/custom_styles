import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { DateFieldComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-datefield-demo",
  standalone: true,
  imports: [CommonModule, FormsModule, DateFieldComponent, DemoHeaderComponent],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="DateField Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components DateField variations"
      >
      </app-demo-header>

      <!-- Default Date Field Demo -->
      <section class="demo-section">
        <h2>Default Date Field</h2>
        <p>Basic date field with no restrictions</p>
        <div class="field-demo">
          <tvsm-datefield [(ngModel)]="date1"></tvsm-datefield>
          <div class="field-result">
            <strong>Selected Date:</strong>
            {{ date1 ? (date1 | date : "medium") : "None" }}
          </div>
        </div>
      </section>

      <!-- Min/Max Dates Demo -->
      <section class="demo-section">
        <h2>With Min/Max Dates</h2>
        <p>Date field restricted to 2025 only (Jan 1 - Dec 31)</p>
        <div class="field-demo">
          <tvsm-datefield
            [(ngModel)]="date2"
            [minDate]="minDate"
            [maxDate]="maxDate"
          >
          </tvsm-datefield>
          <div class="field-result">
            <strong>Selected Date:</strong>
            {{ date2 ? (date2 | date : "medium") : "None" }}
          </div>
          <div class="field-info">
            <small
              >Min: {{ minDate | date : "short" }} | Max:
              {{ maxDate | date : "short" }}</small
            >
          </div>
        </div>
      </section>

      <!-- Required Field Demo -->
      <section class="demo-section">
        <h2>Required Field</h2>
        <p>Date field that must be filled before form submission</p>
        <div class="field-demo">
          <tvsm-datefield
            [(ngModel)]="date3"
            [required]="true"
          ></tvsm-datefield>
          <div class="field-result">
            <strong>Selected Date:</strong>
            {{ date3 ? (date3 | date : "medium") : "None" }}
          </div>
          <div class="field-info">
            <small>This field is required and must be filled</small>
          </div>
        </div>
      </section>

      <!-- Disabled Field Demo -->
      <section class="demo-section">
        <h2>Disabled Field</h2>
        <p>Date field that cannot be interacted with</p>
        <div class="field-demo">
          <tvsm-datefield
            [(ngModel)]="date4"
            [disabled]="true"
          ></tvsm-datefield>
          <div class="field-result">
            <strong>Selected Date:</strong>
            {{ date4 ? (date4 | date : "medium") : "None" }}
          </div>
          <div class="field-info">
            <small>This field is disabled and cannot be modified</small>
          </div>
        </div>
      </section>

      <!-- Error State Demo -->
      <section class="demo-section">
        <h2>Error State</h2>
        <p>Date field showing validation error</p>
        <div class="field-demo">
          <tvsm-datefield [(ngModel)]="date5"></tvsm-datefield>
          <div class="field-result">
            <strong>Selected Date:</strong>
            {{ date5 ? (date5 | date : "medium") : "None" }}
          </div>
          <div class="field-info">
            <small>This field demonstrates error handling</small>
          </div>
        </div>
      </section>

      <!-- Interactive Demo -->
      <section class="demo-section">
        <h2>Interactive Demo</h2>
        <p>Try different date field configurations</p>
        <div class="interactive-demo">
          <div class="demo-controls">
            <label>
              <input
                type="checkbox"
                [(ngModel)]="isRequired"
                (change)="updateInteractiveDemo()"
              />
              Required
            </label>
            <label>
              <input
                type="checkbox"
                [(ngModel)]="isDisabled"
                (change)="updateInteractiveDemo()"
              />
              Disabled
            </label>
            <label>
              <input
                type="checkbox"
                [(ngModel)]="hasMinMax"
                (change)="updateInteractiveDemo()"
              />
              Min/Max Dates (2025)
            </label>
          </div>
          <div class="field-demo">
            <tvsm-datefield
              [(ngModel)]="interactiveDate"
              [required]="isRequired"
              [disabled]="isDisabled"
              [minDate]="hasMinMax ? minDate : undefined"
              [maxDate]="hasMinMax ? maxDate : undefined"
            >
            </tvsm-datefield>
            <div class="field-result">
              <strong>Selected Date:</strong>
              {{
                interactiveDate ? (interactiveDate | date : "medium") : "None"
              }}
            </div>
            <div class="field-info">
              <small>
                {{ isRequired ? "Required" : "Optional" }} |
                {{ isDisabled ? "Disabled" : "Enabled" }}
                {{ hasMinMax ? " | Min/Max: 2025" : "" }}
              </small>
            </div>
          </div>
        </div>
      </section>

      <!-- Code Examples -->
      <section class="demo-section">
        <h2>Code Examples</h2>
        <div class="code-examples">
          <div class="code-block">
            <h3>Basic Usage</h3>
            <pre><code>&lt;tvsm-datefield [(ngModel)]="myDate"&gt;&lt;/tvsm-datefield&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>With Min/Max Dates</h3>
            <pre><code>&lt;tvsm-datefield 
  [(ngModel)]="myDate" 
  [minDate]="minDate" 
  [maxDate]="maxDate"&gt;
&lt;/tvsm-datefield&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Required Field</h3>
            <pre><code>&lt;tvsm-datefield [(ngModel)]="myDate" required&gt;&lt;/tvsm-datefield&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Disabled Field</h3>
            <pre><code>&lt;tvsm-datefield [(ngModel)]="myDate" [disabled]="true"&gt;&lt;/tvsm-datefield&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Interactive Configuration</h3>
            <pre><code>&lt;tvsm-datefield 
  [(ngModel)]="myDate" 
  [required]="isRequired"
  [disabled]="isDisabled"
  [minDate]="minDate"
  [maxDate]="maxDate"&gt;
&lt;/tvsm-datefield&gt;</code></pre>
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
        color: #0055ff;
        margin-bottom: 0.5rem;
        font-size: 1.5rem;
      }

      .demo-section p {
        color: #6c757d;
        margin-bottom: 1.5rem;
        font-size: 1rem;
      }

      .field-demo {
        background: white;
        padding: 1.5rem;
        border-radius: 0.375rem;
        border: 1px solid #dee2e6;
        margin-bottom: 1rem;
      }

      .field-result {
        margin-top: 1rem;
        padding: 0.75rem;
        background: #f8f9fa;
        border-radius: 0.25rem;
        border-left: 3px solid #0055ff;
        font-size: 0.9rem;
      }

      .field-info {
        margin-top: 0.5rem;
        color: #6c757d;
      }

      .interactive-demo {
        background: white;
        padding: 1.5rem;
        border-radius: 0.375rem;
        border: 1px solid #dee2e6;
      }

      .demo-controls {
        display: flex;
        gap: 1rem;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
        align-items: center;
      }

      .demo-controls label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.9rem;
        color: #495057;
      }

      .demo-controls input[type="checkbox"] {
        margin: 0;
      }

      .demo-controls select {
        padding: 0.25rem 0.5rem;
        border: 1px solid #dee2e6;
        border-radius: 0.25rem;
        font-size: 0.9rem;
      }

      .code-examples {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1rem;
      }

      .code-block {
        background: #2d3748;
        border-radius: 0.5rem;
        padding: 1rem;
        color: white;
      }

      .code-block h3 {
        color: #81c784;
        margin-bottom: 0.5rem;
        font-size: 1rem;
      }

      .code-block pre {
        margin: 0;
        overflow-x: auto;
      }

      .code-block code {
        color: #e2e8f0;
        font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
        font-size: 0.85rem;
        line-height: 1.4;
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

        .demo-controls {
          flex-direction: column;
          align-items: flex-start;
        }

        .code-examples {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class DateFieldDemoComponent {
  // Date field values
  date1: Date | null = null;
  date2: Date | null = null;
  date3: Date | null = null;
  date4: Date | null = new Date();
  date5: Date | null = null;

  // Min/Max dates for 2025
  minDate = new Date(2025, 0, 1); // Jan 1, 2025
  maxDate = new Date(2025, 11, 31); // Dec 31, 2025

  // Interactive demo properties
  interactiveDate: Date | null = null;
  isRequired = false;
  isDisabled = false;
  hasMinMax = false;

  updateInteractiveDemo() {
    // This method is called when interactive controls change
    // The template will automatically update the datefield properties
  }
}
