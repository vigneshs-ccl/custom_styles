import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ModalComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-modal-demo",
  standalone: true,
  imports: [CommonModule, ModalComponent, DemoHeaderComponent],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="Modal Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components Modal variations"
      >
      </app-demo-header>

      <!-- Basic Modal Demo -->
      <section class="demo-section">
        <h2>Basic Modal</h2>
        <p>Simple modal without title</p>
        <div class="button-group">
          <button class="demo-button" (click)="showBasic = true">
            Open Basic Modal
          </button>
        </div>

        <tvsm-modal [isOpen]="showBasic" (closed)="showBasic = false">
          <p>
            This is a basic modal without a title. It demonstrates the simplest
            modal implementation.
          </p>
          <p>You can close this modal by:</p>
          <ul>
            <li>Clicking the X button in the top-right corner</li>
            <li>Pressing the ESC key</li>
            <li>Clicking outside the modal (overlay)</li>
          </ul>
          <div class="modal-actions">
            <button class="ok-button" (click)="showBasic = false">OK</button>
            <button class="cancel-button" (click)="showBasic = false">
              Cancel
            </button>
          </div>
        </tvsm-modal>
      </section>

      <!-- Modal with Title Demo -->
      <section class="demo-section">
        <h2>Modal with Title</h2>
        <p>Modal with a descriptive title</p>
        <div class="button-group">
          <button class="demo-button" (click)="showTitle = true">
            Open Title Modal
          </button>
        </div>

        <tvsm-modal
          [isOpen]="showTitle"
          title="Modal with Title"
          (closed)="showTitle = false"
        >
          <p>This modal includes a title in the header section.</p>
          <p>
            The title helps users understand the purpose of the modal and
            provides better context for the content.
          </p>
          <p>
            This is useful for forms, confirmations, and informational dialogs.
          </p>
          <div class="modal-actions">
            <button class="ok-button" (click)="showTitle = false">OK</button>
            <button class="cancel-button" (click)="showTitle = false">
              Cancel
            </button>
          </div>
        </tvsm-modal>
      </section>

      <!-- Large Modal Demo -->
      <section class="demo-section">
        <h2>Large Modal</h2>
        <p>Modal with large size for more content</p>
        <div class="button-group">
          <button class="demo-button" (click)="showLarge = true">
            Open Large Modal
          </button>
        </div>

        <tvsm-modal
          [isOpen]="showLarge"
          title="Large Modal Example"
          size="lg"
          (closed)="showLarge = false"
        >
          <p>
            This is a large modal (size="lg") that provides more space for
            content.
          </p>
          <p>Large modals are perfect for:</p>
          <ul>
            <li>Complex forms with multiple fields</li>
            <li>Data tables and lists</li>
            <li>Image galleries and media content</li>
            <li>Detailed information displays</li>
          </ul>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
          <div class="modal-actions">
            <button class="ok-button" (click)="showLarge = false">OK</button>
            <button class="cancel-button" (click)="showLarge = false">
              Cancel
            </button>
          </div>
        </tvsm-modal>
      </section>

      <!-- Confirmation Modal Demo -->
      <section class="demo-section">
        <h2>Confirmation Modal</h2>
        <p>Modal with footer actions for user confirmation</p>
        <div class="button-group">
          <button class="demo-button" (click)="showConfirm = true">
            Open Confirmation Modal
          </button>
        </div>

        <tvsm-modal
          [isOpen]="showConfirm"
          title="Confirm Action"
          (closed)="showConfirm = false"
        >
          <p>Are you sure you want to perform this action?</p>
          <p>
            This action cannot be undone and will permanently affect your data.
          </p>
          <div class="warning-box">
            <strong>⚠️ Warning:</strong> This is a destructive action that will
            delete all selected items.
          </div>
          <div modal-footer>
            <div class="modal-footer-actions">
              <button class="cancel-button" (click)="onCancel()">Cancel</button>
              <button class="confirm-button" (click)="onConfirm()">
                Confirm Delete
              </button>
            </div>
          </div>
        </tvsm-modal>
      </section>

      <!-- Code Examples -->
      <section class="demo-section">
        <h2>Code Examples</h2>
        <div class="code-examples">
          <div class="code-block">
            <h3>Basic Modal</h3>
            <pre><code>&lt;tvsm-modal [isOpen]="showModal" (closed)="showModal = false"&gt;
  &lt;p&gt;Modal content here&lt;/p&gt;
&lt;/tvsm-modal&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Modal with Title and Footer</h3>
            <pre><code>&lt;tvsm-modal [isOpen]="showModal" title="Modal Title" (closed)="showModal = false"&gt;
  &lt;p&gt;Modal content here&lt;/p&gt;
  &lt;div modal-footer&gt;
    &lt;button (click)="onCancel()"&gt;Cancel&lt;/button&gt;
    &lt;button (click)="onConfirm()"&gt;Confirm&lt;/button&gt;
  &lt;/div&gt;
&lt;/tvsm-modal&gt;</code></pre>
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

      .button-group {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
        align-items: center;
        margin-bottom: 1rem;
      }

      .demo-button {
        background: #0055ff;
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 0.375rem;
        cursor: pointer;
        font-size: 1rem;
        transition: background-color 0.2s ease;
      }

      .demo-button:hover {
        background: #0044cc;
      }

      .modal-content {
        padding: 1rem 0;
      }

      .modal-content p {
        margin-bottom: 1rem;
        line-height: 1.6;
      }

      .modal-content ul {
        margin: 1rem 0;
        padding-left: 1.5rem;
      }

      .modal-content li {
        margin-bottom: 0.5rem;
      }

      .modal-header {
        margin-bottom: 1rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #e9ecef;
      }

      .modal-header h3 {
        margin: 0;
        color: #495057;
        font-size: 1.25rem;
      }

      .warning-box {
        background: #fff3cd;
        border: 1px solid #ffeaa7;
        border-radius: 0.375rem;
        padding: 1rem;
        margin: 1rem 0;
        color: #856404;
      }

      .modal-footer-actions {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
        padding-top: 1rem;
        border-top: 1px solid #e9ecef;
      }

      .modal-actions {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
        padding-top: 1.5rem;
        margin-top: 1.5rem;
        border-top: 1px solid #e9ecef;
      }

      .ok-button {
        background: var(--color-primary-default, #0055ff);
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 0.375rem;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 500;
        transition: all 0.2s ease;
      }

      .ok-button:hover {
        background: var(--color-primary-hover, #0044cc);
        transform: translateY(-1px);
      }

      .ok-button:active {
        transform: translateY(0);
      }

      .cancel-button {
        background: var(--color-secondary-default, #6c757d);
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 0.375rem;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 500;
        transition: all 0.2s ease;
      }

      .cancel-button:hover {
        background: var(--color-secondary-hover, #5a6268);
        transform: translateY(-1px);
      }

      .cancel-button:active {
        transform: translateY(0);
      }

      .confirm-button {
        background: #dc3545;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 0.375rem;
        cursor: pointer;
        font-size: 0.9rem;
        transition: background-color 0.2s ease;
      }

      .confirm-button:hover {
        background: #c82333;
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

        .modal-footer-actions {
          flex-direction: column;
        }

        .modal-actions {
          flex-direction: column;
          align-items: stretch;
        }
      }
    `,
  ],
})
export class ModalDemoComponent {
  // Modal state properties
  showBasic = false;
  showTitle = false;
  showLarge = false;
  showConfirm = false;

  onCancel() {
    this.showConfirm = false;
    console.log("Confirmation cancelled");
  }

  onConfirm() {
    this.showConfirm = false;
    console.log("Action confirmed");
    // Here you would typically perform the actual action
    alert("Action confirmed! (This is just a demo)");
  }
}
