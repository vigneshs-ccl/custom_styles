import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TextareaComponent } from "@Digital-mfg/mhi-ui-components";
import { FormFieldWrapperComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-textarea-demo",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TextareaComponent,
    FormFieldWrapperComponent,
    DemoHeaderComponent,
  ],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="Textarea Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components Textarea variations"
      >
      </app-demo-header>

      <!-- Default Textarea -->
      <section class="demo-section">
        <h2>Default Textarea</h2>
        <p>Basic textarea with placeholder text</p>
        <tvsm-textarea
          placeholder="Enter text here..."
          (valueChange)="onInput($event)"
        ></tvsm-textarea>
      </section>

      <!-- Pre-filled Textarea -->
      <section class="demo-section">
        <h2>Pre-filled Value</h2>
        <p>Textarea with pre-populated content</p>
        <tvsm-textarea
          [placeholder]="'Enter text here...'"
          [(ngModel)]="textValue"
          (valueChange)="onInput($event)"
        ></tvsm-textarea>
      </section>

      <!-- Disabled Textarea -->
      <section class="demo-section">
        <h2>Disabled Textarea</h2>
        <p>Textarea in disabled state</p>
        <tvsm-textarea
          placeholder="Disabled textarea"
          [disabled]="true"
        ></tvsm-textarea>
      </section>

      <!-- With Label and Hint -->
      <section class="demo-section">
        <h2>With Label and Hint</h2>
        <p>
          Textarea wrapped with form field component for labels and helper text
        </p>
        <tvsm-form-field-wrapper
          label="Description"
          for="desc"
          hint="Provide a brief description"
        >
          <tvsm-textarea
            id="desc"
            placeholder="Type here..."
            (valueChange)="onInput($event)"
          ></tvsm-textarea>
        </tvsm-form-field-wrapper>
      </section>

      <!-- Error State -->
      <section class="demo-section">
        <h2>Error State</h2>
        <p>Textarea with error validation state</p>
        <tvsm-form-field-wrapper
          label="Comments"
          for="comments"
          error="This field is required"
        >
          <tvsm-textarea
            id="comments"
            placeholder="Required field"
          ></tvsm-textarea>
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
export class TextareaDemoComponent {
  textValue: string = "This is a pre-filled value.";

  onInput(value: string) {
    console.log("Textarea input:", value);
  }
}
