import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import {
  FormFieldWrapperComponent,
  InputComponent,
  SelectComponent,
  TextareaComponent,
  ButtonComponent,
} from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-formfield-demo",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FormFieldWrapperComponent,
    InputComponent,
    SelectComponent,
    TextareaComponent,
    ButtonComponent,
    DemoHeaderComponent,
  ],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="Form Field Wrapper Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components FormFieldWrapper variations"
      >
      </app-demo-header>

      <!-- Default Form Field -->
      <section class="demo-section">
        <h2>Default Form Field</h2>
        <p>Basic form field with label and input</p>
        <div class="formfield-demo">
          <tvsm-form-field-wrapper label="Email" for="email">
            <tvsm-input
              id="email"
              [(ngModel)]="email"
              placeholder="Enter your email"
            ></tvsm-input>
          </tvsm-form-field-wrapper>
        </div>
        <div class="demo-output">
          <p>
            <strong>Current Value:</strong> "{{ email || "No value entered" }}"
          </p>
        </div>
      </section>

      <!-- Required Field -->
      <section class="demo-section">
        <h2>Required Field</h2>
        <p>Form field marked as required with asterisk indicator</p>
        <div class="formfield-demo">
          <tvsm-form-field-wrapper
            label="Username"
            for="username"
            [required]="true"
          >
            <tvsm-input
              id="username"
              [(ngModel)]="username"
              placeholder="Enter your username"
            ></tvsm-input>
          </tvsm-form-field-wrapper>
        </div>
        <div class="demo-output">
          <p>
            <strong>Current Value:</strong> "{{
              username || "No value entered"
            }}"
          </p>
          <p>
            <strong>Status:</strong>
            <span [style.color]="username ? '#28a745' : '#dc3545'">{{
              username ? "✅ Valid" : "❌ Required"
            }}</span>
          </p>
        </div>
      </section>

      <!-- With Hint -->
      <section class="demo-section">
        <h2>With Hint</h2>
        <p>Form field with helpful hint text below the input</p>
        <div class="formfield-demo">
          <tvsm-form-field-wrapper
            label="Password"
            for="password"
            hint="Must be at least 8 characters"
          >
            <tvsm-input
              id="password"
              type="password"
              [(ngModel)]="password"
              placeholder="Enter your password"
            ></tvsm-input>
          </tvsm-form-field-wrapper>
        </div>
        <div class="demo-output">
          <p>
            <strong>Current Value:</strong> "{{
              password ? "••••••••" : "No value entered"
            }}"
          </p>
          <p>
            <strong>Validation:</strong>
            <span
              [style.color]="
                password && password.length >= 8 ? '#28a745' : '#dc3545'
              "
              >{{
                password && password.length >= 8
                  ? "✅ Valid length"
                  : "❌ Too short"
              }}</span
            >
          </p>
        </div>
      </section>

      <!-- Error State -->
      <section class="demo-section">
        <h2>Error State</h2>
        <p>Form field with error validation and error message</p>
        <div class="formfield-demo">
          <tvsm-form-field-wrapper
            label="Phone"
            for="phone"
            [error]="phoneError || ''"
          >
            <tvsm-input
              id="phone"
              [(ngModel)]="phone"
              (blur)="validatePhone()"
              placeholder="Enter 10-digit phone number"
            ></tvsm-input>
          </tvsm-form-field-wrapper>
        </div>
        <div class="demo-output">
          <p>
            <strong>Current Value:</strong> "{{ phone || "No value entered" }}"
          </p>
          <p>
            <strong>Validation:</strong>
            <span [style.color]="phoneError ? '#dc3545' : '#28a745'">{{
              phoneError || "✅ Valid format"
            }}</span>
          </p>
        </div>
      </section>

      <!-- Disabled Field -->
      <section class="demo-section">
        <h2>Disabled Field</h2>
        <p>Form field in disabled state - cannot be interacted with</p>
        <div class="formfield-demo">
          <tvsm-form-field-wrapper
            label="Country"
            for="country"
            state="disabled"
          >
            <tvsm-input
              id="country"
              value="India"
              [disabled]="true"
            ></tvsm-input>
          </tvsm-form-field-wrapper>
        </div>
        <div class="demo-output">
          <p>
            <strong>Status:</strong>
            <span style="color: #6c757d;">🚫 DISABLED - Cannot interact</span>
          </p>
        </div>
      </section>

      <!-- Interactive Demo -->
      <section class="demo-section">
        <h2>Interactive Demo</h2>
        <p>Try these form fields to see different behaviors:</p>

        <div class="interactive-demo">
          <div class="demo-item">
            <h4>1. Type in this email field:</h4>
            <tvsm-form-field-wrapper label="Email Address" for="demo-email">
              <tvsm-input
                id="demo-email"
                [(ngModel)]="demoEmail"
                placeholder="user@example.com"
              ></tvsm-input>
            </tvsm-form-field-wrapper>
            <div class="demo-output">
              <p>
                <strong>Result:</strong> "{{
                  demoEmail || "Start typing above"
                }}"
              </p>
            </div>
          </div>

          <div class="demo-item">
            <h4>2. Try this required field (leave empty):</h4>
            <tvsm-form-field-wrapper
              label="Full Name"
              for="demo-name"
              [required]="true"
            >
              <tvsm-input
                id="demo-name"
                [(ngModel)]="demoName"
                placeholder="Enter your full name"
              ></tvsm-input>
            </tvsm-form-field-wrapper>
            <div class="demo-output">
              <p>
                <strong>Result:</strong> "{{
                  demoName || "Required field - please enter a value"
                }}"
              </p>
            </div>
          </div>

          <div class="demo-item">
            <h4>3. Enter a phone number (blur to validate):</h4>
            <tvsm-form-field-wrapper
              label="Phone Number"
              for="demo-phone"
              [error]="demoPhoneError || ''"
            >
              <tvsm-input
                id="demo-phone"
                [(ngModel)]="demoPhone"
                (blur)="validateDemoPhone()"
                placeholder="1234567890"
              ></tvsm-input>
            </tvsm-form-field-wrapper>
            <div class="demo-output">
              <p>
                <strong>Result:</strong> "{{
                  demoPhone || "Enter a phone number above"
                }}"
              </p>
              <p>
                <strong>Validation:</strong>
                <span [style.color]="demoPhoneError ? '#dc3545' : '#28a745'">{{
                  demoPhoneError || "✅ Valid format"
                }}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Comprehensive Form Example -->
      <section class="demo-section">
        <h2>Complete Form Example</h2>
        <p>
          A realistic form demonstrating multiple field types, validation, and
          form actions.
        </p>

        <form
          class="comprehensive-form"
          (ngSubmit)="onFormSubmit()"
          #formRef="ngForm"
        >
          <div class="form-grid">
            <!-- Personal Information -->
            <div class="form-section">
              <h3>Personal Information</h3>

              <tvsm-form-field-wrapper
                label="Full Name"
                for="fullName"
                [required]="true"
                [error]="formErrors['fullName'] || ''"
              >
                <tvsm-input
                  id="fullName"
                  [(ngModel)]="formData.fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  (blur)="validateField('fullName')"
                ></tvsm-input>
              </tvsm-form-field-wrapper>

              <tvsm-form-field-wrapper
                label="Email Address"
                for="email"
                [required]="true"
                [error]="formErrors['email'] || ''"
              >
                <tvsm-input
                  id="email"
                  type="email"
                  [(ngModel)]="formData.email"
                  name="email"
                  placeholder="your.email@example.com"
                  (blur)="validateField('email')"
                ></tvsm-input>
              </tvsm-form-field-wrapper>

              <tvsm-form-field-wrapper
                label="Phone Number"
                for="phone"
                [required]="true"
                [error]="formErrors['phone'] || ''"
              >
                <tvsm-input
                  id="phone"
                  type="text"
                  [(ngModel)]="formData.phone"
                  name="phone"
                  placeholder="(555) 123-4567"
                  (blur)="validateField('phone')"
                ></tvsm-input>
              </tvsm-form-field-wrapper>

              <tvsm-form-field-wrapper
                label="Date of Birth"
                for="dob"
                [error]="formErrors['dob'] || ''"
              >
                <tvsm-input
                  id="dob"
                  type="text"
                  [(ngModel)]="formData.dob"
                  name="dob"
                  placeholder="YYYY-MM-DD"
                  (blur)="validateField('dob')"
                ></tvsm-input>
              </tvsm-form-field-wrapper>
            </div>

            <!-- Professional Information -->
            <div class="form-section">
              <h3>Professional Information</h3>

              <tvsm-form-field-wrapper
                label="Job Title"
                for="jobTitle"
                [required]="true"
                [error]="formErrors['jobTitle'] || ''"
              >
                <tvsm-input
                  id="jobTitle"
                  [(ngModel)]="formData.jobTitle"
                  name="jobTitle"
                  placeholder="e.g., Software Engineer"
                  (blur)="validateField('jobTitle')"
                ></tvsm-input>
              </tvsm-form-field-wrapper>

              <tvsm-form-field-wrapper
                label="Company"
                for="company"
                [required]="true"
                [error]="formErrors['company'] || ''"
              >
                <tvsm-input
                  id="company"
                  [(ngModel)]="formData.company"
                  name="company"
                  placeholder="Your company name"
                  (blur)="validateField('company')"
                ></tvsm-input>
              </tvsm-form-field-wrapper>

              <tvsm-form-field-wrapper
                label="Experience Level"
                for="experience"
                [required]="true"
                [error]="formErrors['experience'] || ''"
              >
                <tvsm-select
                  id="experience"
                  [(ngModel)]="formData.experience"
                  name="experience"
                  [options]="experienceOptions"
                  placeholder="Select your experience level"
                  (selectionChange)="validateField('experience')"
                ></tvsm-select>
              </tvsm-form-field-wrapper>

              <tvsm-form-field-wrapper
                label="Skills"
                for="skills"
                hint="Select multiple skills"
              >
                <tvsm-select
                  id="skills"
                  [(ngModel)]="formData.skills"
                  name="skills"
                  [options]="skillsOptions"
                  [multiple]="true"
                  placeholder="Select your skills"
                ></tvsm-select>
              </tvsm-form-field-wrapper>
            </div>

            <!-- Additional Information -->
            <div class="form-section full-width">
              <h3>Additional Information</h3>

              <tvsm-form-field-wrapper
                label="Bio"
                for="bio"
                hint="Tell us about yourself (optional)"
              >
                <tvsm-textarea
                  id="bio"
                  [(ngModel)]="formData.bio"
                  name="bio"
                  placeholder="Write a brief description about yourself..."
                  [rows]="4"
                  [maxLength]="500"
                ></tvsm-textarea>
              </tvsm-form-field-wrapper>

              <tvsm-form-field-wrapper
                label="Website"
                for="website"
                hint="Your personal website or portfolio"
              >
                <tvsm-input
                  id="website"
                  type="text"
                  [(ngModel)]="formData.website"
                  name="website"
                  placeholder="https://yourwebsite.com"
                ></tvsm-input>
              </tvsm-form-field-wrapper>

              <div class="checkbox-field">
                <label class="checkbox-label">
                  <input
                    type="checkbox"
                    [(ngModel)]="formData.newsletter"
                    name="newsletter"
                  />
                  <span class="checkbox-text"
                    >Subscribe to our newsletter for updates and tips</span
                  >
                </label>
              </div>

              <div class="checkbox-field">
                <label class="checkbox-label">
                  <input
                    type="checkbox"
                    [(ngModel)]="formData.terms"
                    name="terms"
                    [required]="true"
                  />
                  <span class="checkbox-text"
                    >I agree to the
                    <a href="#" class="link">Terms of Service</a> and
                    <a href="#" class="link">Privacy Policy</a></span
                  >
                </label>
                @if (formErrors['terms']) {
                <span class="error-message">{{ formErrors["terms"] }}</span>
                }
              </div>
            </div>
          </div>

          <!-- Form Actions -->
          <div class="form-actions">
            <tvsm-button
              variant="secondary"
              type="button"
              (clicked)="onFormClear()"
            >
              Clear Form
            </tvsm-button>
            <tvsm-button
              variant="primary"
              type="submit"
              [disabled]="isSubmitting"
            >
              {{ isSubmitting ? "Submitting..." : "Submit Application" }}
            </tvsm-button>
          </div>
        </form>

        <!-- Form Status -->
        @if (formSubmission) {
        <div class="form-status">
          <div
            class="status-message"
            [class.success]="formSubmission.success"
            [class.error]="!formSubmission.success"
          >
            <h4>
              {{
                formSubmission.success
                  ? "✅ Form Submitted Successfully!"
                  : "❌ Form Submission Failed"
              }}
            </h4>
            <p>{{ formSubmission.message }}</p>
            @if (formSubmission.success && formSubmission.data) {
            <div class="submitted-data">
              <h5>Submitted Data:</h5>
              <pre>{{ formSubmission.data | json }}</pre>
            </div>
            }
          </div>
        </div>
        }
      </section>

      <!-- Code Examples -->
      <section class="demo-section">
        <h2>Code Examples</h2>
        <div class="code-examples">
          <div class="code-block">
            <h3>Basic Form Field</h3>
            <pre><code>&lt;tvsm-form-field-wrapper label="Email" for="email"&gt;
  &lt;tvsm-input id="email" [(ngModel)]="email"&gt;&lt;/tvsm-input&gt;
&lt;/tvsm-form-field-wrapper&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Required Field with Hint</h3>
            <pre><code>&lt;tvsm-form-field-wrapper 
  label="Password" 
  for="password" 
  required 
  hint="Must be at least 8 characters"&gt;
  &lt;tvsm-input 
    id="password" 
    type="password" 
    [(ngModel)]="password"&gt;
  &lt;/tvsm-input&gt;
&lt;/tvsm-form-field-wrapper&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Error State</h3>
            <pre><code>&lt;tvsm-form-field-wrapper 
  label="Phone" 
  for="phone" 
  [error]="phoneError"&gt;
  &lt;tvsm-input 
    id="phone" 
    [(ngModel)]="phone" 
    (blur)="validatePhone()"&gt;
  &lt;/tvsm-input&gt;
&lt;/tvsm-form-field-wrapper&gt;</code></pre>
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

      .formfield-demo {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
        margin-bottom: 1rem;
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

      /* Comprehensive Form Styles */
      .comprehensive-form {
        background: var(--color-background-default, #fff);
        border-radius: 0.5rem;
        padding: 2rem;
        border: 1px solid var(--color-neutral-200, #dee2e6);
      }

      .form-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
        margin-bottom: 2rem;
      }

      .form-section {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .form-section.full-width {
        grid-column: 1 / -1;
      }

      .form-section h3 {
        margin: 0 0 1rem 0;
        color: var(--color-neutral-700, #495057);
        font-size: 1.25rem;
        font-weight: 600;
        border-bottom: 2px solid var(--color-primary-default, #0055ff);
        padding-bottom: 0.5rem;
      }

      .checkbox-field {
        margin-top: 1rem;
      }

      .checkbox-label {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        cursor: pointer;
        font-size: 0.9rem;
        color: var(--color-neutral-700, #495057);
      }

      .checkbox-label input[type="checkbox"] {
        margin-top: 0.2rem;
        cursor: pointer;
      }

      .checkbox-text {
        line-height: 1.4;
      }

      .link {
        color: var(--color-primary-default, #0055ff);
        text-decoration: none;
      }

      .link:hover {
        text-decoration: underline;
      }

      .error-message {
        display: block;
        color: var(--color-error-default, #dc3545);
        font-size: 0.875rem;
        margin-top: 0.5rem;
      }

      .form-actions {
        display: flex;
        justify-content: flex-end;
        gap: 1rem;
        padding-top: 2rem;
        border-top: 1px solid var(--color-neutral-200, #dee2e6);
      }

      .form-status {
        margin-top: 2rem;
      }

      .status-message {
        padding: 1.5rem;
        border-radius: 0.5rem;
        border: 1px solid;
      }

      .status-message.success {
        background-color: var(--color-success-50, #f0f9ff);
        border-color: var(--color-success-200, #bfdbfe);
        color: var(--color-success-800, #1e40af);
      }

      .status-message.error {
        background-color: var(--color-error-50, #fef2f2);
        border-color: var(--color-error-200, #fecaca);
        color: var(--color-error-800, #991b1b);
      }

      .status-message h4 {
        margin: 0 0 0.5rem 0;
        font-size: 1.1rem;
      }

      .status-message p {
        margin: 0 0 1rem 0;
        font-size: 0.9rem;
      }

      .submitted-data {
        margin-top: 1rem;
        padding: 1rem;
        background-color: var(--color-neutral-100, #f8f9fa);
        border-radius: 0.25rem;
        border: 1px solid var(--color-neutral-200, #dee2e6);
      }

      .submitted-data h5 {
        margin: 0 0 0.5rem 0;
        font-size: 0.9rem;
        color: var(--color-neutral-700, #495057);
      }

      .submitted-data pre {
        margin: 0;
        font-size: 0.8rem;
        color: var(--color-neutral-600, #6c757d);
        white-space: pre-wrap;
        word-break: break-word;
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

        .demo-output {
          min-width: auto;
          width: 100%;
        }

        .comprehensive-form {
          padding: 1.5rem;
        }

        .form-grid {
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        .form-actions {
          flex-direction: column;
          align-items: stretch;
        }

        .form-actions tvsm-button {
          width: 100%;
        }
      }
    `,
  ],
})
export class FormFieldWrapperDemoComponent {
  // Form field values
  email = "";
  username = "";
  password = "";
  phone = "";
  phoneError: string | null = null;

  // Demo values
  demoEmail = "";
  demoName = "";
  demoPhone = "";
  demoPhoneError: string | null = null;

  // Comprehensive Form Data
  formData = {
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    jobTitle: "",
    company: "",
    experience: "",
    skills: [] as string[],
    bio: "",
    website: "",
    newsletter: false,
    terms: false,
  };

  formErrors: { [key: string]: string } = {};
  isSubmitting = false;
  formSubmission: { success: boolean; message: string; data?: any } | null =
    null;

  // Select Options
  experienceOptions = [
    { value: "entry", label: "Entry Level (0-2 years)" },
    { value: "mid", label: "Mid Level (3-5 years)" },
    { value: "senior", label: "Senior Level (6-10 years)" },
    { value: "lead", label: "Lead/Principal (10+ years)" },
    { value: "executive", label: "Executive Level" },
  ];

  skillsOptions = [
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "angular", label: "Angular" },
    { value: "react", label: "React" },
    { value: "vue", label: "Vue.js" },
    { value: "nodejs", label: "Node.js" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "csharp", label: "C#" },
    { value: "php", label: "PHP" },
    { value: "sql", label: "SQL" },
    { value: "aws", label: "AWS" },
    { value: "docker", label: "Docker" },
    { value: "kubernetes", label: "Kubernetes" },
    { value: "git", label: "Git" },
  ];

  validatePhone() {
    this.phoneError = this.phone.match(/^[0-9]{10}$/)
      ? null
      : "Phone number must be 10 digits";
  }

  validateDemoPhone() {
    this.demoPhoneError = this.demoPhone.match(/^[0-9]{10}$/)
      ? null
      : "Phone number must be 10 digits";
  }

  // Comprehensive Form Methods
  validateField(fieldName: string): void {
    const value = this.formData[fieldName as keyof typeof this.formData];
    let error = "";

    switch (fieldName) {
      case "fullName":
        if (!value || (value as string).trim().length < 2) {
          error = "Full name must be at least 2 characters";
        }
        break;

      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value || !emailRegex.test(value as string)) {
          error = "Please enter a valid email address";
        }
        break;

      case "phone":
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (
          !value ||
          !phoneRegex.test((value as string).replace(/[\s\-\(\)]/g, ""))
        ) {
          error = "Please enter a valid phone number";
        }
        break;

      case "dob":
        if (value) {
          const dob = new Date(value as string);
          const today = new Date();
          const age = today.getFullYear() - dob.getFullYear();
          if (age < 13 || age > 120) {
            error = "Please enter a valid date of birth";
          }
        }
        break;

      case "jobTitle":
        if (!value || (value as string).trim().length < 2) {
          error = "Job title must be at least 2 characters";
        }
        break;

      case "company":
        if (!value || (value as string).trim().length < 2) {
          error = "Company name must be at least 2 characters";
        }
        break;

      case "experience":
        if (!value) {
          error = "Please select your experience level";
        }
        break;

      case "website":
        if (value) {
          const urlRegex = /^https?:\/\/.+/;
          if (!urlRegex.test(value as string)) {
            error =
              "Please enter a valid URL (starting with http:// or https://)";
          }
        }
        break;

      case "terms":
        if (!value) {
          error = "You must agree to the terms and conditions";
        }
        break;
    }

    if (error) {
      this.formErrors[fieldName] = error;
    } else {
      delete this.formErrors[fieldName];
    }
  }

  validateForm(): boolean {
    // Clear previous errors
    this.formErrors = {};

    // Validate all required fields
    const requiredFields = [
      "fullName",
      "email",
      "phone",
      "jobTitle",
      "company",
      "experience",
      "terms",
    ];
    requiredFields.forEach((field) => this.validateField(field));

    // Validate optional fields if they have values
    const optionalFields = ["dob", "website"];
    optionalFields.forEach((field) => {
      if (this.formData[field as keyof typeof this.formData]) {
        this.validateField(field);
      }
    });

    return Object.keys(this.formErrors).length === 0;
  }

  onFormSubmit(): void {
    if (!this.validateForm()) {
      this.formSubmission = {
        success: false,
        message: "Please fix the errors below before submitting.",
      };
      return;
    }

    this.isSubmitting = true;
    this.formSubmission = null;

    // Simulate form submission
    setTimeout(() => {
      this.isSubmitting = false;

      // Simulate success/failure (90% success rate for demo)
      const success = Math.random() > 0.1;

      if (success) {
        this.formSubmission = {
          success: true,
          message:
            "Your application has been submitted successfully! We will review your information and get back to you soon.",
          data: { ...this.formData },
        };
      } else {
        this.formSubmission = {
          success: false,
          message:
            "There was an error submitting your application. Please try again or contact support if the problem persists.",
        };
      }
    }, 2000);
  }

  onFormClear(): void {
    this.formData = {
      fullName: "",
      email: "",
      phone: "",
      dob: "",
      jobTitle: "",
      company: "",
      experience: "",
      skills: [],
      bio: "",
      website: "",
      newsletter: false,
      terms: false,
    };
    this.formErrors = {};
    this.formSubmission = null;
  }
}
