import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import {
  SelectComponent,
  FormFieldWrapperComponent,
  SelectOption,
} from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-select-demo",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SelectComponent,
    FormFieldWrapperComponent,
    DemoHeaderComponent,
  ],
  template: `
    <div class="select-demo">
      <app-demo-header
        title="Select Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components Select variations"
      >
      </app-demo-header>

      <main class="demo-content">
        <!-- Default Select -->
        <section class="demo-section">
          <h2>Default Select</h2>
          <p>Basic select component with options</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-select
              [options]="options"
              (selectionChange)="onSelectChange($event)"
            >
            </tvsm-select>
          </div>
        </section>

        <!-- Pre-selected Value -->
        <section class="demo-section">
          <h2>Pre-selected Value</h2>
          <p>Select component with a pre-selected option</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-select
              [options]="options"
              [(ngModel)]="preSelectedValue"
              (selectionChange)="onSelectChange($event)"
            >
            </tvsm-select>
          </div>
          <p style="margin-top: 0.5rem; font-size: 0.875rem; color: #666;">
            Pre-selected value: {{ preSelectedValue }}
          </p>
        </section>

        <!-- Disabled Select -->
        <section class="demo-section">
          <h2>Disabled Select</h2>
          <p>Select component in disabled state</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-select [options]="options" [disabled]="true"> </tvsm-select>
          </div>
        </section>

        <!-- Select with Label and Hint -->
        <section class="demo-section">
          <h2>Select with Label and Hint</h2>
          <p>
            Select component wrapped with form field for labels and helper text
          </p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-form-field-wrapper
              label="Choose your preference"
              for="select-with-hint"
              hint="Select the option that best fits your needs"
            >
              <tvsm-select
                id="select-with-hint"
                [options]="options"
                placeholder="Choose option"
                (selectionChange)="onSelectChange($event)"
              >
              </tvsm-select>
            </tvsm-form-field-wrapper>
          </div>
        </section>

        <!-- Select with Error State -->
        <section class="demo-section">
          <h2>Select with Error State</h2>
          <p>Select component with error validation state</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-form-field-wrapper
              label="Required Selection"
              for="select-with-error"
              error="Required field"
              [required]="true"
            >
              <tvsm-select
                id="select-with-error"
                [options]="options"
                placeholder="Please select an option"
                (selectionChange)="onSelectChange($event)"
              >
              </tvsm-select>
            </tvsm-form-field-wrapper>
          </div>
        </section>

        <!-- Interactive Demo -->
        <section class="demo-section">
          <h2>Interactive Demo</h2>
          <p>Live demonstration of select value binding</p>
          <div style="display:flex; gap:1rem; align-items:center;">
            <tvsm-select
              [options]="options"
              [(ngModel)]="selectedOption"
              (selectionChange)="onSelectChange($event)"
            >
            </tvsm-select>
            <button
              (click)="clearSelection()"
              style="padding: 0.5rem 1rem; background: #dc2626; color: white; border: none; border-radius: 4px; cursor: pointer;"
            >
              Clear Selection
            </button>
          </div>
          <p style="margin-top: 0.5rem; font-size: 0.875rem; color: #666;">
            Selected: {{ selectedOption || "None" }} | Check console for change
            events
          </p>
        </section>

        <!-- Prefix Icon Examples -->
        <section class="demo-section">
          <h2>Prefix Icon Examples</h2>
          <p>
            Showcasing configurable prefix icons (left side) with background
            styling options
          </p>

          <div class="icon-demo-grid">
            <div class="icon-demo-item">
              <h3>Default Prefix Icon</h3>
              <p><em>Standard prefix icon with no background</em></p>
              <tvsm-select
                [options]="options"
                [showPrefixIcon]="true"
                placeholder="Select with prefix icon"
              >
              </tvsm-select>
            </div>

            <div class="icon-demo-item">
              <h3>Rounded Background</h3>
              <p><em>Prefix icon with rounded background</em></p>
              <tvsm-select
                [options]="options"
                [showPrefixIcon]="true"
                iconBackground="rounded"
                placeholder="Select with rounded icon"
              >
              </tvsm-select>
            </div>

            <div class="icon-demo-item">
              <h3>Square Background</h3>
              <p><em>Prefix icon with square background</em></p>
              <tvsm-select
                [options]="options"
                [showPrefixIcon]="true"
                iconBackground="square"
                placeholder="Select with square icon"
              >
              </tvsm-select>
            </div>

            <div class="icon-demo-item">
              <h3>Custom Prefix Icon</h3>
              <p><em>Custom prefix icon with rounded background</em></p>
              <ng-template #customPrefixIcon>
                <span style="font-size: 16px;">🏢</span>
              </ng-template>
              <tvsm-select
                [options]="options"
                [showPrefixIcon]="true"
                [prefixIcon]="customPrefixIcon"
                iconBackground="rounded"
                placeholder="Select department"
              >
              </tvsm-select>
            </div>

            <div class="icon-demo-item">
              <h3>SVG Prefix Icon</h3>
              <p><em>SVG prefix icon with square background</em></p>
              <ng-template #svgPrefixIcon>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                  ></path>
                  <polyline points="3.27,6.96 12,12.01 20.73,6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
              </ng-template>
              <tvsm-select
                [options]="options"
                [showPrefixIcon]="true"
                [prefixIcon]="svgPrefixIcon"
                iconBackground="square"
                placeholder="Select category"
              >
              </tvsm-select>
            </div>

            <div class="icon-demo-item">
              <h3>User Icon</h3>
              <p><em>User prefix icon with rounded background</em></p>
              <ng-template #userPrefixIcon>
                <span style="font-size: 16px;">👤</span>
              </ng-template>
              <tvsm-select
                [options]="options"
                [showPrefixIcon]="true"
                [prefixIcon]="userPrefixIcon"
                iconBackground="rounded"
                placeholder="Select user"
              >
              </tvsm-select>
            </div>
          </div>
        </section>

        <!-- Dropdown Icon Examples -->
        <section class="demo-section">
          <h2>Dropdown Icon Examples</h2>
          <p>Showcasing configurable dropdown icons (right side)</p>

          <div class="icon-demo-grid">
            <div class="icon-demo-item">
              <h3>Default Dropdown Icon</h3>
              <p><em>Standard dropdown arrow icon</em></p>
              <tvsm-select
                [options]="options"
                placeholder="Select with default dropdown"
              >
              </tvsm-select>
            </div>

            <div class="icon-demo-item">
              <h3>Default Dropdown Arrow</h3>
              <p><em>Native browser dropdown arrow (default behavior)</em></p>
              <tvsm-select
                [options]="options"
                placeholder="Select with native dropdown"
              >
              </tvsm-select>
            </div>

            <div class="icon-demo-item">
              <h3>Custom Dropdown Icon</h3>
              <p><em>Custom dropdown/filter icon</em></p>
              <ng-template #customDropdownIcon>
                <span style="font-size: 16px;">🔍</span>
              </ng-template>
              <tvsm-select
                [options]="options"
                [filterIcon]="customDropdownIcon"
                placeholder="Select with custom dropdown"
              >
              </tvsm-select>
            </div>

            <div class="icon-demo-item">
              <h3>SVG Dropdown Icon</h3>
              <p><em>Using SVG icon for better scalability</em></p>
              <ng-template #svgDropdownIcon>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              </ng-template>
              <tvsm-select
                [options]="options"
                [filterIcon]="svgDropdownIcon"
                placeholder="Select with SVG dropdown"
              >
              </tvsm-select>
            </div>
          </div>
        </section>

        <!-- Combined Examples -->
        <section class="demo-section">
          <h2>Combined Icon Examples</h2>
          <p>Showcasing both prefix and dropdown icons together</p>

          <div class="icon-demo-grid">
            <div class="icon-demo-item">
              <h3>Prefix + Default Dropdown</h3>
              <p><em>Custom prefix with default dropdown</em></p>
              <ng-template #searchPrefixIcon>
                <span style="font-size: 16px;">🔍</span>
              </ng-template>
              <tvsm-select
                [options]="options"
                [showPrefixIcon]="true"
                [prefixIcon]="searchPrefixIcon"
                iconBackground="rounded"
                placeholder="Search and select"
              >
              </tvsm-select>
            </div>

            <div class="icon-demo-item">
              <h3>Custom Both Icons</h3>
              <p><em>Custom prefix and dropdown icons</em></p>
              <ng-template #folderPrefixIcon>
                <span style="font-size: 16px;">📁</span>
              </ng-template>
              <ng-template #customDropdownIcon2>
                <span style="font-size: 16px;">⬇️</span>
              </ng-template>
              <tvsm-select
                [options]="options"
                [showPrefixIcon]="true"
                [prefixIcon]="folderPrefixIcon"
                iconBackground="square"
                [filterIcon]="customDropdownIcon2"
                placeholder="Select folder"
              >
              </tvsm-select>
            </div>
          </div>
        </section>

        <!-- Code Examples -->
        <section class="demo-section">
          <h2>Code Examples</h2>
          <div class="code-examples">
            <div class="code-block">
              <h3>Basic Select</h3>
              <pre><code>&lt;tvsm-select [options]="options"&gt;&lt;/tvsm-select&gt;</code></pre>
            </div>
            <div class="code-block">
              <h3>Pre-selected Value</h3>
              <pre><code>&lt;tvsm-select [options]="options" [(ngModel)]="selectedValue"&gt;&lt;/tvsm-select&gt;</code></pre>
            </div>
            <div class="code-block">
              <h3>Disabled Select</h3>
              <pre><code>&lt;tvsm-select [options]="options" [disabled]="true"&gt;&lt;/tvsm-select&gt;</code></pre>
            </div>
            <div class="code-block">
              <h3>Default Behavior</h3>
              <pre><code>&lt;tvsm-select [options]="options"&gt;&lt;/tvsm-select&gt;</code></pre>
            </div>
            <div class="code-block">
              <h3>Prefix Icon</h3>
              <pre><code>&lt;tvsm-select 
  [options]="options" 
  [showPrefixIcon]="true"
  iconBackground="rounded"&gt;
&lt;/tvsm-select&gt;</code></pre>
            </div>
            <div class="code-block">
              <h3>Custom Prefix Icon</h3>
              <pre><code>&lt;ng-template #customPrefixIcon&gt;
  &lt;span&gt;🏢&lt;/span&gt;
&lt;/ng-template&gt;

&lt;tvsm-select 
  [options]="options" 
  [showPrefixIcon]="true"
  [prefixIcon]="customPrefixIcon"
  iconBackground="rounded"&gt;
&lt;/tvsm-select&gt;</code></pre>
            </div>
            <div class="code-block">
              <h3>Custom Dropdown Icon</h3>
              <pre><code>&lt;ng-template #customDropdownIcon&gt;
  &lt;span&gt;🔍&lt;/span&gt;
&lt;/ng-template&gt;

&lt;tvsm-select 
  [options]="options" 
  [filterIcon]="customDropdownIcon"&gt;
&lt;/tvsm-select&gt;</code></pre>
            </div>
            <div class="code-block">
              <h3>Both Custom Icons</h3>
              <pre><code>&lt;ng-template #prefixIcon&gt;
  &lt;span&gt;🔍&lt;/span&gt;
&lt;/ng-template&gt;
&lt;ng-template #dropdownIcon&gt;
  &lt;span&gt;⬇️&lt;/span&gt;
&lt;/ng-template&gt;

&lt;tvsm-select 
  [options]="options" 
  [showPrefixIcon]="true"
  [prefixIcon]="prefixIcon"
  iconBackground="square"
  [filterIcon]="dropdownIcon"&gt;
&lt;/tvsm-select&gt;</code></pre>
            </div>
            <div class="code-block">
              <h3>With Form Field Wrapper</h3>
              <pre><code>&lt;tvsm-form-field-wrapper label="Label" hint="Hint"&gt;
  &lt;tvsm-select [options]="options"&gt;&lt;/tvsm-select&gt;
&lt;/tvsm-form-field-wrapper&gt;</code></pre>
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [
    `
      .select-demo {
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

      .demo-content {
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }

      section h3 {
        margin: 0 0 1rem 0;
        font-size: 1.25rem;
        font-weight: 600;
        color: #374151;
      }

      button:hover {
        background: #b91c1c;
      }

      button:active {
        background: #991b1b;
      }

      .theme-selector {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .theme-selector label {
        font-size: 0.875rem;
        font-weight: 500;
        color: #374151;
      }

      .theme-selector select {
        padding: 0.5rem;
        border: 1px solid #d1d5db;
        border-radius: 0.375rem;
        background: white;
        font-size: 0.875rem;
        cursor: pointer;
      }

      .theme-selector select:focus {
        outline: none;
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
      }

      .icon-demo-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
        margin: 1rem 0;
      }

      .icon-demo-item {
        padding: 1.5rem;
        background: white;
        border-radius: 0.5rem;
        border: 1px solid #dee2e6;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      .icon-demo-item h3 {
        margin: 0 0 1rem 0;
        color: #495057;
        font-size: 1rem;
        font-weight: 600;
      }

      .icon-demo-item p {
        margin: 0 0 1rem 0;
        color: #6c757d;
        font-size: 0.875rem;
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
    `,
  ],
})
export class SelectDemoComponent {
  options: SelectOption[] = [
    { value: "", label: "Choose option" },
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
  ];
  selectedOption: string | string[] = "";
  preSelectedValue: string = "option2"; // Pre-select Option 2

  onSelectChange(value: string | string[]) {
    this.selectedOption = value;
    console.log("Selected option:", value);
  }

  clearSelection() {
    this.selectedOption = "";
    console.log("Selection cleared");
  }
}
