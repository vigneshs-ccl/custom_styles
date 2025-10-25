import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SearchbarComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-searchbar-demo",
  standalone: true,
  imports: [CommonModule, SearchbarComponent, DemoHeaderComponent],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="SearchBar Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components SearchBar variations"
      >
      </app-demo-header>

      <!-- Default SearchBar Section -->
      <section class="demo-section">
        <h2>Default SearchBar</h2>
        <p>
          <strong>Try this:</strong> Type anything in the search box below.
          You'll see the result appear immediately as you type.
        </p>
        <div class="searchbar-demo">
          <tvsm-searchbar
            placeholder="Type something here..."
            (onSearch)="onSearch($event)"
          >
          </tvsm-searchbar>
          <div class="demo-output">
            <p>
              <strong>Live Result:</strong> "{{
                lastQuery || "Start typing above to see results"
              }}"
            </p>
          </div>
        </div>
      </section>

      <!-- Debounced SearchBar Section -->
      <section class="demo-section">
        <h2>Debounced SearchBar (300ms)</h2>
        <p>
          <strong>Try this:</strong> Type quickly in the search box below.
          Notice how the result only appears AFTER you stop typing for 300ms
          (0.3 seconds). This prevents too many API calls.
        </p>
        <div class="searchbar-demo">
          <tvsm-searchbar
            placeholder="Type quickly and watch the delay..."
            [debounce]="300"
            (onSearch)="onDebouncedSearch($event)"
          >
          </tvsm-searchbar>
          <div class="demo-output">
            <p>
              <strong>Delayed Result:</strong> "{{
                lastDebounced || "Type above and wait 300ms to see results"
              }}"
            </p>
            <p><em>💡 Tip: Type fast and notice the delay!</em></p>
          </div>
        </div>
      </section>

      <!-- Clearable SearchBar Section -->
      <section class="demo-section">
        <h2>Clearable SearchBar</h2>
        <p>
          <strong>Try this:</strong> Type something in the search box below,
          then click the <strong>X button</strong> on the right to clear it
          instantly.
        </p>
        <div class="searchbar-demo">
          <tvsm-searchbar
            placeholder="Type something, then click X to clear..."
            [clearable]="true"
            (onSearch)="onClearableSearch($event)"
          >
          </tvsm-searchbar>
          <div class="demo-output">
            <p>
              <strong>Current Value:</strong> "{{
                lastClearable || "Type above and click X to clear"
              }}"
            </p>
            <p><em>💡 Tip: Look for the X button on the right side!</em></p>
          </div>
        </div>
      </section>

      <!-- Disabled SearchBar Section -->
      <section class="demo-section">
        <h2>Disabled SearchBar</h2>
        <p>
          <strong>Try this:</strong> Try to click or type in the search box
          below. You'll notice it's grayed out and won't respond - it's
          disabled!
        </p>
        <div class="searchbar-demo">
          <tvsm-searchbar
            placeholder="This search bar is disabled"
            [disabled]="true"
          >
          </tvsm-searchbar>
          <div class="demo-output">
            <p>
              <strong>Status:</strong>
              <span style="color: #dc3545;">❌ DISABLED</span>
            </p>
            <p>
              <em
                >💡 Tip: Notice how it looks grayed out and won't accept
                input!</em
              >
            </p>
          </div>
        </div>
      </section>

      <!-- Advanced Examples -->
      <section class="demo-section">
        <h2>Advanced Examples</h2>
        <p>Different search bar configurations for various use cases</p>

        <div class="searchbar-grid">
          <div class="searchbar-example">
            <h3>Small SearchBar</h3>
            <p><em>Compact size for tight spaces</em></p>
            <div class="searchbar-small">
              <tvsm-searchbar
                placeholder="Small search..."
                (onSearch)="onSearch($event)"
              >
              </tvsm-searchbar>
            </div>
          </div>

          <div class="searchbar-example">
            <h3>Large SearchBar</h3>
            <p><em>Bigger size for prominent search</em></p>
            <div class="searchbar-large">
              <tvsm-searchbar
                placeholder="Large search..."
                (onSearch)="onSearch($event)"
              >
              </tvsm-searchbar>
            </div>
          </div>

          <div class="searchbar-example">
            <h3>With Initial Value</h3>
            <p><em>Pre-filled with default text</em></p>
            <tvsm-searchbar
              placeholder="Search with initial value..."
              [value]="initialValue"
              (onSearch)="onSearch($event)"
            >
            </tvsm-searchbar>
          </div>

          <div class="searchbar-example">
            <h3>Custom Debounce</h3>
            <p><em>500ms delay (slower than default)</em></p>
            <tvsm-searchbar
              placeholder="Custom 500ms debounce..."
              [debounce]="500"
              (onSearch)="onDebouncedSearch($event)"
            >
            </tvsm-searchbar>
          </div>
        </div>
      </section>

      <!-- Quick Comparison -->
      <section class="demo-section">
        <h2>Quick Comparison</h2>
        <p>Here's a side-by-side comparison of the main differences:</p>

        <div class="comparison-grid">
          <div class="comparison-item">
            <h4>🚀 Default SearchBar</h4>
            <p>
              <strong>Behavior:</strong> Shows results immediately as you type
            </p>
            <p><strong>Use case:</strong> Local search, instant feedback</p>
            <tvsm-searchbar
              placeholder="Type to see instant results..."
              (onSearch)="onSearch($event)"
            >
            </tvsm-searchbar>
            <div class="demo-output">
              <p>
                <strong>Live Result:</strong> "{{
                  lastQuery || "Start typing above"
                }}"
              </p>
            </div>
          </div>

          <div class="comparison-item">
            <h4>⏱️ Debounced SearchBar</h4>
            <p><strong>Behavior:</strong> Waits 300ms after you stop typing</p>
            <p>
              <strong>Use case:</strong> API calls, performance optimization
            </p>
            <tvsm-searchbar
              placeholder="Type fast and wait..."
              [debounce]="300"
              (onSearch)="onDebouncedSearch($event)"
            >
            </tvsm-searchbar>
            <div class="demo-output">
              <p>
                <strong>Delayed Result:</strong> "{{
                  lastDebounced || "Type above and wait 300ms"
                }}"
              </p>
            </div>
          </div>

          <div class="comparison-item">
            <h4>❌ Clearable SearchBar</h4>
            <p><strong>Behavior:</strong> Has an X button to clear instantly</p>
            <p><strong>Use case:</strong> User convenience, easy reset</p>
            <tvsm-searchbar
              placeholder="Type something, then click X..."
              [clearable]="true"
              (onSearch)="onClearableSearch($event)"
            >
            </tvsm-searchbar>
            <div class="demo-output">
              <p>
                <strong>Current Value:</strong> "{{
                  lastClearable || "Type above and click X to clear"
                }}"
              </p>
            </div>
          </div>

          <div class="comparison-item">
            <h4>🚫 Disabled SearchBar</h4>
            <p><strong>Behavior:</strong> Cannot be clicked or typed in</p>
            <p>
              <strong>Use case:</strong> Conditional forms, read-only states
            </p>
            <tvsm-searchbar placeholder="This is disabled" [disabled]="true">
            </tvsm-searchbar>
            <div class="demo-output">
              <p>
                <strong>Status:</strong>
                <span style="color: #dc3545;">❌ DISABLED</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Interactive Demo -->
      <section class="demo-section">
        <h2>Interactive Demo</h2>
        <p>Try these search bars to see the differences in action:</p>

        <div class="interactive-demo">
          <div class="demo-item">
            <h4>1. Type in this search bar (instant results):</h4>
            <tvsm-searchbar
              placeholder="Type anything here..."
              (onSearch)="onSearch($event)"
            >
            </tvsm-searchbar>
            <div class="demo-output">
              <p>
                <strong>Result:</strong> "{{
                  lastQuery || "Start typing above"
                }}"
              </p>
            </div>
          </div>

          <div class="demo-item">
            <h4>2. Type in this search bar (300ms delay):</h4>
            <tvsm-searchbar
              placeholder="Type quickly and wait..."
              [debounce]="300"
              (onSearch)="onDebouncedSearch($event)"
            >
            </tvsm-searchbar>
            <div class="demo-output">
              <p>
                <strong>Result:</strong> "{{
                  lastDebounced || "Type above and wait 300ms"
                }}"
              </p>
            </div>
          </div>

          <div class="demo-item">
            <h4>3. Type in this search bar, then click X to clear:</h4>
            <tvsm-searchbar
              placeholder="Type something, then click X..."
              [clearable]="true"
              (onSearch)="onClearableSearch($event)"
            >
            </tvsm-searchbar>
            <div class="demo-output">
              <p>
                <strong>Result:</strong> "{{
                  lastClearable || "Type above and click X to clear"
                }}"
              </p>
            </div>
          </div>

          <div class="demo-item">
            <h4>4. Try to type in this disabled search bar:</h4>
            <tvsm-searchbar placeholder="This is disabled" [disabled]="true">
            </tvsm-searchbar>
            <div class="demo-output">
              <p>
                <strong>Status:</strong>
                <span style="color: #dc3545;"
                  >❌ DISABLED - Cannot interact</span
                >
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Icon Configuration Examples -->
      <section class="demo-section">
        <h2>Icon Configuration Examples</h2>
        <p>Showcasing configurable icons for the searchbar component</p>

        <div class="icon-demo-grid">
          <div class="icon-demo-item">
            <h3>Default Icons</h3>
            <p><em>Standard search and clear icons</em></p>
            <tvsm-searchbar
              placeholder="Search with default icons"
              [clearable]="true"
              (onSearch)="onSearch($event)"
            >
            </tvsm-searchbar>
          </div>

          <div class="icon-demo-item">
            <h3>No Icons</h3>
            <p><em>Clean look without any icons</em></p>
            <tvsm-searchbar
              placeholder="Search without icons"
              [showIcon]="false"
              [clearable]="true"
              (onSearch)="onSearch($event)"
            >
            </tvsm-searchbar>
          </div>

          <div class="icon-demo-item">
            <h3>Custom Search Icon</h3>
            <p><em>Custom search icon with default clear</em></p>
            <ng-template #customSearchIcon>
              <span style="font-size: 16px;">🔎</span>
            </ng-template>
            <tvsm-searchbar
              placeholder="Search with custom search icon"
              [searchIcon]="customSearchIcon"
              [clearable]="true"
              (onSearch)="onSearch($event)"
            >
            </tvsm-searchbar>
          </div>

          <div class="icon-demo-item">
            <h3>Custom Clear Icon</h3>
            <p><em>Default search with custom clear icon</em></p>
            <ng-template #customClearIcon>
              <span style="font-size: 14px;">❌</span>
            </ng-template>
            <tvsm-searchbar
              placeholder="Search with custom clear icon"
              [clearIcon]="customClearIcon"
              [clearable]="true"
              (onSearch)="onSearch($event)"
            >
            </tvsm-searchbar>
          </div>

          <div class="icon-demo-item">
            <h3>Both Custom Icons</h3>
            <p><em>Fully customized search and clear icons</em></p>
            <ng-template #customSearchIcon2>
              <span style="font-size: 16px; padding: 10px;">🔍</span>
            </ng-template>
            <ng-template #customClearIcon2>
              <span style="font-size: 14px;">🗑️</span>
            </ng-template>
            <tvsm-searchbar
              placeholder="Search with custom icons"
              [searchIcon]="customSearchIcon2"
              [clearIcon]="customClearIcon2"
              [clearable]="true"
              (onSearch)="onSearch($event)"
            >
            </tvsm-searchbar>
          </div>

          <div class="icon-demo-item">
            <h3>SVG Custom Icons</h3>
            <p><em>Using SVG icons for better scalability</em></p>
            <ng-template #svgSearchIcon>
              <span style="font-size: 16px; padding: 10px;">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </span>
            </ng-template>
            <ng-template #svgClearIcon>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </ng-template>
            <tvsm-searchbar
              placeholder="Search with SVG icons"
              [searchIcon]="svgSearchIcon"
              [clearIcon]="svgClearIcon"
              [clearable]="true"
              (onSearch)="onSearch($event)"
            >
            </tvsm-searchbar>
          </div>

          <div class="icon-demo-item">
            <h3>Icon with Background</h3>
            <p>
              <em>Colored chip behind the prefix icon via CSS variables</em>
            </p>
            <div class="icon-bg-example">
              <tvsm-searchbar
                placeholder="Search with colored icon background"
                [clearable]="true"
                (onSearch)="onSearch($event)"
              >
              </tvsm-searchbar>
            </div>
          </div>
        </div>
      </section>

      <!-- Code Examples -->
      <section class="demo-section">
        <h2>Code Examples</h2>
        <div class="code-examples">
          <div class="code-block">
            <h3>Basic SearchBar</h3>
            <pre><code>&lt;tvsm-searchbar 
  placeholder="Search..." 
  (onSearch)="onSearch($event)"&gt;
&lt;/tvsm-searchbar&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Debounced SearchBar</h3>
            <pre><code>&lt;tvsm-searchbar 
  placeholder="Search with debounce..." 
  [debounce]="300" 
  (onSearch)="onDebouncedSearch($event)"&gt;
&lt;/tvsm-searchbar&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Clearable SearchBar</h3>
            <pre><code>&lt;tvsm-searchbar 
  placeholder="Clearable search..." 
  [clearable]="true" 
  (onSearch)="onClearableSearch($event)"&gt;
&lt;/tvsm-searchbar&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>No Icons</h3>
            <pre><code>&lt;tvsm-searchbar 
  placeholder="Search without icons" 
  [showIcon]="false"
  (onSearch)="onSearch($event)"&gt;
&lt;/tvsm-searchbar&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Custom Icons</h3>
            <pre><code>&lt;ng-template #customSearchIcon&gt;
  &lt;span&gt;🔎&lt;/span&gt;
&lt;/ng-template&gt;
&lt;ng-template #customClearIcon&gt;
  &lt;span&gt;❌&lt;/span&gt;
&lt;/ng-template&gt;

&lt;tvsm-searchbar 
  placeholder="Custom icons"
  [searchIcon]="customSearchIcon"
  [clearIcon]="customClearIcon"
  [clearable]="true"
  (onSearch)="onSearch($event)"&gt;
&lt;/tvsm-searchbar&gt;</code></pre>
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

      section {
        margin-bottom: 2rem;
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

      .searchbar-demo {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .demo-output {
        background: #e9ecef;
        padding: 1rem;
        border-radius: 0.375rem;
        border: 1px solid #ced4da;
        text-align: center;
        margin-top: 1rem;
      }

      .demo-output p {
        margin: 0.5rem 0;
        color: #495057;
        font-size: 0.875rem;
      }

      .demo-output p:first-child {
        font-weight: 600;
        color: #0055ff;
      }

      .searchbar-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
      }

      .comparison-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1.5rem;
        margin-top: 1rem;
        align-items: start;
      }

      .comparison-item {
        background: white;
        padding: 1.5rem;
        border-radius: 0.5rem;
        border: 1px solid #dee2e6;
        text-align: center;
        display: flex;
        flex-direction: column;
        min-height: 200px;
      }

      .comparison-item h4 {
        margin: 0 0 1rem 0;
        color: #495057;
        font-size: 1rem;
      }

      .comparison-item p {
        margin: 0.5rem 0;
        font-size: 0.875rem;
        color: #6c757d;
      }

      .comparison-item tvsm-searchbar {
        margin: 1rem 0;
        flex-shrink: 0;
      }

      .comparison-item .demo-output {
        margin-top: auto;
        padding-top: 1rem;
      }

      .searchbar-small {
        max-width: 200px;
      }

      .searchbar-small .tvsm-searchbar {
        padding: 0.25rem;
        font-size: 0.875rem;
      }

      .searchbar-small .tvsm-searchbar__input {
        font-size: 0.875rem;
      }

      .searchbar-large {
        max-width: 100%;
      }

      .searchbar-large .tvsm-searchbar {
        padding: 1rem;
        font-size: 1.25rem;
        min-height: 60px;
      }

      .searchbar-large .tvsm-searchbar__input {
        font-size: 1.25rem;
      }

      .searchbar-large .tvsm-searchbar__icon {
        font-size: 1.5rem;
      }

      .searchbar-large .tvsm-searchbar__clear {
        font-size: 1.25rem;
      }

      .interactive-demo {
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }

      .demo-item {
        background: white;
        padding: 1.5rem;
        border-radius: 0.5rem;
        border: 1px solid #dee2e6;
      }

      .demo-item h4 {
        margin: 0 0 1rem 0;
        color: #495057;
        font-size: 1rem;
      }

      .searchbar-example {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
        padding: 1.5rem;
        background: white;
        border-radius: 0.5rem;
        border: 1px solid #dee2e6;
      }

      .searchbar-example h3 {
        margin: 0;
        color: #495057;
        font-size: 1rem;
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

      /* Example of coloring the icon background */
      .icon-bg-example {
        --search-icon-bg: #eef5ff;
        --search-icon-padding: 0.25rem;
        --search-icon-radius: 6px;
        --color-icon: #1e66f5;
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

        .searchbar-grid {
          grid-template-columns: 1fr;
        }

        .comparison-grid {
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        .comparison-item {
          min-height: 180px;
          padding: 1rem;
        }

        .demo-output {
          min-width: auto;
          width: 100%;
        }
      }
    `,
  ],
})
export class SearchBarDemoComponent {
  // Search state
  lastQuery = "";
  lastDebounced = "";
  lastClearable = "";
  initialValue = "Initial search value";

  onSearch(query: string) {
    this.lastQuery = query;
    console.log("Search query:", query);
  }

  onDebouncedSearch(query: string) {
    this.lastDebounced = query;
    console.log("Debounced search query:", query);
  }

  onClearableSearch(query: string) {
    this.lastClearable = query;
    console.log("Clearable search query:", query);
  }
}
