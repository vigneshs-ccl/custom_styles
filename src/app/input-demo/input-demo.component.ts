import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { InputComponent } from "@Digital-mfg/mhi-ui-components";
import { FormFieldWrapperComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-input-demo",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputComponent,
    FormFieldWrapperComponent,
    DemoHeaderComponent,
  ],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="Input Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components Input variations"
      >
      </app-demo-header>

      <!-- Default Input -->
      <section class="demo-section">
        <h2>Default Input</h2>
        <p>Basic input field with placeholder text</p>
        <tvsm-input
          placeholder="Enter text"
          (valueChange)="onInput($event)"
        ></tvsm-input>
      </section>

      <!-- Pre-filled Input -->
      <section class="demo-section">
        <h2>Pre-filled Value</h2>
        <p>Input field with pre-populated content</p>
        <tvsm-input
          placeholder="Enter text"
          [(ngModel)]="inputValue"
          (valueChange)="onInput($event)"
        ></tvsm-input>
      </section>

      <!-- Disabled Input -->
      <section class="demo-section">
        <h2>Disabled Input</h2>
        <p>Input field in disabled state</p>
        <tvsm-input placeholder="Disabled input" [disabled]="true"></tvsm-input>
      </section>

      <!-- With Label and Hint -->
      <section class="demo-section">
        <h2>With Label and Hint</h2>
        <p>
          Input wrapped with form field component for labels and helper text
        </p>
        <tvsm-form-field-wrapper
          label="Username"
          for="username"
          hint="Enter your username"
        >
          <tvsm-input
            id="username"
            placeholder="Type here..."
            (valueChange)="onInput($event)"
          ></tvsm-input>
        </tvsm-form-field-wrapper>
      </section>

      <!-- Error State -->
      <section class="demo-section">
        <h2>Error State</h2>
        <p>Input field with error validation state</p>
        <tvsm-form-field-wrapper
          label="Email"
          for="email"
          error="Invalid value"
        >
          <tvsm-input
            id="email"
            type="email"
            placeholder="Enter email"
          ></tvsm-input>
        </tvsm-form-field-wrapper>
      </section>

      <!-- Required Input -->
      <section class="demo-section">
        <h2>Required Input</h2>
        <p>Input field marked as required with validation</p>
        <tvsm-form-field-wrapper
          label="Password"
          for="password"
          [required]="true"
        >
          <tvsm-input
            id="password"
            type="password"
            placeholder="Enter password"
            [required]="true"
          ></tvsm-input>
        </tvsm-form-field-wrapper>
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
      }
    `,
  ],
})
export class InputDemoComponent {
  inputValue: string = "This is a pre-filled value.";

  onInput(value: string) {
    console.log("Input value:", value);
  }
}
