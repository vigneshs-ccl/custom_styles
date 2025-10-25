import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ToastComponent, AlertComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-toast-demo",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ToastComponent,
    AlertComponent,
    DemoHeaderComponent,
  ],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="Toast & Alert Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components Toast and Alert variations"
      >
      </app-demo-header>

      <!-- Toast Variants Demo -->
      <section class="demo-section">
        <h2>Toast Variants</h2>
        <p>
          Click buttons to show different toast types. Toasts auto-dismiss after
          3 seconds.
        </p>
        <div class="button-group">
          <button class="demo-button success" (click)="showToast('success')">
            Show Success Toast
          </button>
          <button class="demo-button error" (click)="showToast('error')">
            Show Error Toast
          </button>
          <button class="demo-button warning" (click)="showToast('warning')">
            Show Warning Toast
          </button>
          <button class="demo-button info" (click)="showToast('info')">
            Show Info Toast
          </button>
        </div>

        <div class="toast-container">
          @for (toast of toasts; track trackByToast($index, toast)) {
          <tvsm-toast
            [variant]="toast.variant"
            [message]="toast.message"
            [duration]="3000"
            (closed)="removeToast(toast)"
          >
          </tvsm-toast>
          }
        </div>

        <div class="demo-info">
          <small>Active toasts: {{ toasts.length }}</small>
        </div>
      </section>

      <!-- Toast Positions Demo -->
      <section class="demo-section">
        <h2>Toast Positions</h2>
        <p>
          Toasts can be positioned at different locations on the screen. Click
          buttons to see toasts appear in different positions.
        </p>
        <div class="button-group">
          <button
            class="demo-button primary"
            (click)="showPositionToast('top-left')"
          >
            Top Left
          </button>
          <button
            class="demo-button primary"
            (click)="showPositionToast('top-center')"
          >
            Top Center
          </button>
          <button
            class="demo-button primary"
            (click)="showPositionToast('top-right')"
          >
            Top Right
          </button>
          <button
            class="demo-button primary"
            (click)="showPositionToast('bottom-left')"
          >
            Bottom Left
          </button>
          <button
            class="demo-button primary"
            (click)="showPositionToast('bottom-center')"
          >
            Bottom Center
          </button>
          <button
            class="demo-button primary"
            (click)="showPositionToast('bottom-right')"
          >
            Bottom Right
          </button>
        </div>

        <div class="toast-container">
          @for (toast of positionToasts; track trackByToast($index, toast)) {
          <tvsm-toast
            [variant]="toast.variant"
            [message]="toast.message"
            [position]="toast.position"
            [duration]="4000"
            (closed)="removePositionToast(toast)"
          >
          </tvsm-toast>
          }
        </div>

        <div class="demo-info">
          <small>Active position toasts: {{ positionToasts.length }}</small>
        </div>
      </section>

      <!-- Alert Variants Demo -->
      <section class="demo-section">
        <h2>Alert Variants</h2>
        <p>
          Persistent alerts with close buttons. These stay visible until
          manually dismissed.
        </p>
        <div class="alert-container">
          <tvsm-alert
            variant="success"
            message="Profile updated successfully! Your changes have been saved."
            [dismissible]="true"
            (closed)="onAlertClose('success')"
          >
          </tvsm-alert>

          <tvsm-alert
            variant="error"
            message="Server error occurred! Please try again later or contact support."
            [dismissible]="true"
            (closed)="onAlertClose('error')"
          >
          </tvsm-alert>

          <tvsm-alert
            variant="warning"
            message="Password will expire soon. Please update your password to maintain security."
            [dismissible]="true"
            (closed)="onAlertClose('warning')"
          >
          </tvsm-alert>

          <tvsm-alert
            variant="info"
            message="New update available. Click here to download the latest version."
            [dismissible]="true"
            (closed)="onAlertClose('info')"
          >
          </tvsm-alert>
        </div>

        <div class="demo-info">
          <small>Alerts are persistent and require manual dismissal</small>
        </div>
      </section>

      <!-- Interactive Demo -->
      <section class="demo-section">
        <h2>Interactive Demo</h2>
        <p>Create custom toasts and alerts with your own messages</p>
        <div class="interactive-demo">
          <div class="demo-controls">
            <div class="control-group">
              <label for="message-input">Message:</label>
              <input
                id="message-input"
                type="text"
                [(ngModel)]="customMessage"
                placeholder="Enter your message..."
                class="message-input"
              />
            </div>

            <div class="control-group">
              <label for="variant-select">Variant:</label>
              <select id="variant-select" [(ngModel)]="selectedVariant">
                <option value="success">Success</option>
                <option value="error">Error</option>
                <option value="warning">Warning</option>
                <option value="info">Info</option>
              </select>
            </div>

            <div class="control-group">
              <label for="type-select">Type:</label>
              <select id="type-select" [(ngModel)]="selectedType">
                <option value="toast">Toast (Auto-dismiss)</option>
                <option value="alert">Alert (Persistent)</option>
              </select>
            </div>
          </div>

          <div class="button-group">
            <button
              class="demo-button primary"
              (click)="showCustomMessage()"
              [disabled]="!customMessage.trim()"
            >
              Show {{ selectedType === "toast" ? "Toast" : "Alert" }}
            </button>
            <button
              class="demo-button secondary"
              (click)="clearAllToasts()"
              [disabled]="toasts.length === 0"
            >
              Clear All Toasts
            </button>
          </div>
        </div>
      </section>

      <!-- Code Examples -->
      <section class="demo-section">
        <h2>Code Examples</h2>
        <div class="code-examples">
          <div class="code-block">
            <h3>Basic Toast</h3>
            <pre><code>&lt;tvsm-toast 
  variant="success" 
  message="Operation completed!" 
  [duration]="3000"&gt;
&lt;/tvsm-toast&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Toast with Close Handler</h3>
            <pre><code>&lt;tvsm-toast 
  variant="error" 
  message="Something went wrong!" 
  [duration]="5000"
            (closed)="onToastClose($event)"&gt;
&lt;/tvsm-toast&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Dismissible Alert</h3>
            <pre><code>&lt;tvsm-alert 
  variant="warning" 
  message="Please check your input." 
  [dismissible]="true"
            (closed)="onAlertClose($event)"&gt;
&lt;/tvsm-alert&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Dynamic Toast Array</h3>
            <pre><code>@for (toast of toasts; track toast.id) {
  &lt;tvsm-toast
    [variant]="toast.variant"
    [message]="toast.message"
    [duration]="3000"
    (closed)="removeToast(toast)"&gt;
  &lt;/tvsm-toast&gt;
}</code></pre>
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

      .button-group {
        display: flex;
        gap: 1rem;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
      }

      .demo-button {
        padding: 0.75rem 1.5rem;
        border: none;
        border-radius: 0.375rem;
        font-size: 0.9rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
        min-width: 140px;
      }

      .demo-button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }

      .demo-button.success {
        background: var(--color-success-default, #28a745);
        color: white;
      }

      .demo-button.success:hover:not(:disabled) {
        background: var(--color-success-600, #218838);
      }

      .demo-button.error {
        background: var(--color-error-default, #dc3545);
        color: white;
      }

      .demo-button.error:hover:not(:disabled) {
        background: var(--color-error-600, #c82333);
      }

      .demo-button.warning {
        background: var(--color-warning-default, #ffc107);
        color: #212529;
      }

      .demo-button.warning:hover:not(:disabled) {
        background: var(--color-warning-600, #e0a800);
      }

      .demo-button.info {
        background: var(--color-primary-default, #17a2b8);
        color: white;
      }

      .demo-button.info:hover:not(:disabled) {
        background: var(--color-primary-600, #138496);
      }

      .demo-button.primary {
        background: var(--color-primary-default, #0055ff);
        color: white;
      }

      .demo-button.primary:hover:not(:disabled) {
        background: var(--color-primary-600, #0044cc);
      }

      .demo-button.secondary {
        background: var(--color-secondary-default, #6c757d);
        color: white;
      }

      .demo-button.secondary:hover:not(:disabled) {
        background: var(--color-secondary-600, #5a6268);
      }

      .toast-container {
        position: relative;
        min-height: 60px;
        margin-bottom: 1rem;
      }

      .alert-container {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-bottom: 1rem;
      }

      .demo-info {
        color: #6c757d;
        font-size: 0.9rem;
      }

      .interactive-demo {
        background: white;
        padding: 1.5rem;
        border-radius: 0.375rem;
        border: 1px solid #dee2e6;
      }

      .demo-controls {
        display: flex;
        gap: 1.5rem;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
        align-items: end;
      }

      .control-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        min-width: 200px;
      }

      .control-group label {
        font-weight: 500;
        color: #495057;
        font-size: 0.9rem;
      }

      .message-input {
        padding: 0.5rem;
        border: 1px solid #dee2e6;
        border-radius: 0.25rem;
        font-size: 0.9rem;
      }

      .message-input:focus {
        outline: none;
        border-color: #0055ff;
        box-shadow: 0 0 0 2px rgba(0, 85, 255, 0.1);
      }

      .control-group select {
        padding: 0.5rem;
        border: 1px solid #dee2e6;
        border-radius: 0.25rem;
        font-size: 0.9rem;
        background: white;
      }

      .control-group select:focus {
        outline: none;
        border-color: #0055ff;
        box-shadow: 0 0 0 2px rgba(0, 85, 255, 0.1);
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

        .button-group {
          flex-direction: column;
        }

        .demo-button {
          min-width: auto;
          width: 100%;
        }

        .demo-controls {
          flex-direction: column;
          align-items: stretch;
        }

        .control-group {
          min-width: auto;
        }

        .code-examples {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class ToastDemoComponent {
  // Toast management
  toasts: {
    id: number;
    variant: "success" | "error" | "warning" | "info";
    message: string;
  }[] = [];
  positionToasts: {
    id: number;
    variant: "success" | "error" | "warning" | "info";
    message: string;
    position:
      | "top-right"
      | "top-left"
      | "top-center"
      | "bottom-right"
      | "bottom-left"
      | "bottom-center";
  }[] = [];
  private toastIdCounter = 0;

  // Interactive demo properties
  customMessage = "";
  selectedVariant: "success" | "error" | "warning" | "info" = "success";
  selectedType: "toast" | "alert" = "toast";

  showToast(type: "success" | "error" | "warning" | "info") {
    const messages = {
      success: "Profile updated successfully!",
      error: "Something went wrong.",
      info: "This is an info message.",
      warning: "Please check your input.",
    };

    const toast = {
      id: ++this.toastIdCounter,
      variant: type,
      message: messages[type],
    };

    this.toasts.push(toast);
  }

  removeToast(toast: {
    id: number;
    variant: "success" | "error" | "warning" | "info";
    message: string;
  }) {
    this.toasts = this.toasts.filter((t) => t.id !== toast.id);
  }

  trackByToast(
    index: number,
    toast: {
      id: number;
      variant: "success" | "error" | "warning" | "info";
      message: string;
    }
  ): number {
    return toast.id;
  }

  showPositionToast(
    position:
      | "top-right"
      | "top-left"
      | "top-center"
      | "bottom-right"
      | "bottom-left"
      | "bottom-center"
  ) {
    const messages = {
      "top-left": "Toast in top-left position",
      "top-center": "Toast in top-center position",
      "top-right": "Toast in top-right position",
      "bottom-left": "Toast in bottom-left position",
      "bottom-center": "Toast in bottom-center position",
      "bottom-right": "Toast in bottom-right position",
    };

    const toast = {
      id: ++this.toastIdCounter,
      variant: "info" as const,
      message: messages[position],
      position: position,
    };

    this.positionToasts.push(toast);
  }

  removePositionToast(toast: {
    id: number;
    variant: "success" | "error" | "warning" | "info";
    message: string;
    position:
      | "top-right"
      | "top-left"
      | "top-center"
      | "bottom-right"
      | "bottom-left"
      | "bottom-center";
  }) {
    this.positionToasts = this.positionToasts.filter((t) => t.id !== toast.id);
  }

  showCustomMessage() {
    if (!this.customMessage.trim()) return;

    if (this.selectedType === "toast") {
      const toast = {
        id: ++this.toastIdCounter,
        variant: this.selectedVariant,
        message: this.customMessage.trim(),
      };
      this.toasts.push(toast);
    } else {
      // For alerts, we could implement a similar system or just show a message
      console.log(
        `Alert: ${this.customMessage.trim()} (${this.selectedVariant})`
      );
    }

    // Clear the input
    this.customMessage = "";
  }

  clearAllToasts() {
    this.toasts = [];
  }

  onAlertClose(type: string) {
    console.log(`${type} alert closed`);
  }
}
