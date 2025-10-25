import { Component, TemplateRef, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import {
  DropdownComponent,
  DropdownOption,
} from "@Digital-mfg/mhi-ui-components";
import {
  CustomSvgIconComponent,
  CustomImageIconComponent,
  CustomArrowIconComponent,
} from "../components/custom-icons.component";

@Component({
  selector: "app-dropdown-demo",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DropdownComponent,
    CustomSvgIconComponent,
    CustomImageIconComponent,
    CustomArrowIconComponent,
  ],
  template: `
    <div class="demo-container">
      <div class="demo-header">
        <h1>Dropdown Component</h1>
        <p>
          Custom dropdown with search functionality and multi-select options
        </p>
      </div>

      <!-- Basic Dropdown Demo -->
      <section class="demo-section">
        <h2>Basic Dropdown</h2>
        <p>Simple dropdown with single selection.</p>
        <div class="demo-controls">
          <tvsm-dropdown
            [options]="basicOptions"
            placeholder="Select Status"
            [searchable]="false"
            [multiple]="false"
            (selectionChange)="onBasicSelectionChange($event)"
          ></tvsm-dropdown>
        </div>
        <p class="demo-info">Selected: {{ basicSelected }}</p>
      </section>

      <!-- Searchable Dropdown Demo -->
      <section class="demo-section">
        <h2>Searchable Dropdown</h2>
        <p>Dropdown with search functionality and filter icon.</p>
        <div class="demo-controls">
          <tvsm-dropdown
            [options]="searchableOptions"
            placeholder="Select Status"
            [searchable]="true"
            [multiple]="false"
            [filterIcon]="true"
            searchPlaceholder="Search"
            (selectionChange)="onSearchableSelectionChange($event)"
            (searchChange)="onSearchChange($event)"
          ></tvsm-dropdown>
        </div>
        <p class="demo-info">
          Selected: {{ searchableSelected }} | Search: {{ searchTerm }}
        </p>
      </section>

      <!-- Multi-select Dropdown Demo -->
      <section class="demo-section">
        <h2>Multi-select Dropdown</h2>
        <p>
          Dropdown with checkboxes for multiple selection, matching your design.
        </p>
        <div class="demo-controls">
          <tvsm-dropdown
            [options]="multiSelectOptions"
            placeholder="Select Status"
            [searchable]="true"
            [multiple]="true"
            [showCheckboxes]="true"
            [filterIcon]="true"
            searchPlaceholder="Search"
            (selectionChange)="onMultiSelectChange($event)"
          ></tvsm-dropdown>
        </div>
        <p class="demo-info">
          Selected: {{ multiSelected.length }} items -
          {{ multiSelected.join(", ") }}
        </p>
      </section>

      <!-- Disabled Dropdown Demo -->
      <section class="demo-section">
        <h2>Disabled Dropdown</h2>
        <p>Dropdown in disabled state.</p>
        <div class="demo-controls">
          <tvsm-dropdown
            [options]="basicOptions"
            placeholder="Select Status"
            [disabled]="true"
          ></tvsm-dropdown>
        </div>
      </section>

      <!-- Custom Width Demo -->
      <section class="demo-section">
        <h2>Custom Width</h2>
        <p>Dropdown with custom width.</p>
        <div class="demo-controls">
          <tvsm-dropdown
            [options]="basicOptions"
            placeholder="Select Status"
            width="300px"
            (selectionChange)="onCustomWidthChange($event)"
          ></tvsm-dropdown>
        </div>
        <p class="demo-info">Selected: {{ customWidthSelected }}</p>
      </section>

      <!-- Configurable Icons Demo -->
      <section class="demo-section">
        <h2>Configurable Icons & Custom Classes</h2>
        <p>Dropdown with custom icons and custom CSS classes.</p>
        <div class="demo-controls">
          <tvsm-dropdown
            [options]="basicOptions"
            placeholder="Custom Icons"
            [searchable]="true"
            [multiple]="true"
            [showCheckboxes]="true"
            [filterIcon]="true"
            filterIconContent="⚙️"
            searchIconContent="🔎"
            arrowIconContent="▶"
            customClass="custom-dropdown-style"
            (selectionChange)="onCustomIconsChange($event)"
          ></tvsm-dropdown>
        </div>
        <p class="demo-info">
          Selected: {{ customIconsSelected.length }} items -
          {{ customIconsSelected.join(", ") }}
        </p>
      </section>

      <!-- Template Icons Demo -->
      <section class="demo-section">
        <h2>Template Icons (SVG/Components)</h2>
        <p>
          Dropdown using Angular components/templates as icons instead of text
          content.
        </p>
        <div class="demo-controls">
          <tvsm-dropdown
            [options]="basicOptions"
            placeholder="Template Icons"
            [searchable]="true"
            [multiple]="false"
            [filterIcon]="true"
            [filterIconTemplate]="svgIconTemplate"
            [searchIconTemplate]="imageIconTemplate"
            [arrowIconTemplate]="arrowIconTemplate"
            customClass="template-icons-style"
            (selectionChange)="onTemplateIconsChange($event)"
          ></tvsm-dropdown>
        </div>
        <p class="demo-info">Selected: {{ templateIconsSelected }}</p>
      </section>
    </div>

    <!-- Template definitions for custom icons -->
    <ng-template #svgIconTemplate>
      <app-custom-svg-icon></app-custom-svg-icon>
    </ng-template>

    <ng-template #imageIconTemplate>
      <app-custom-image-icon></app-custom-image-icon>
    </ng-template>

    <ng-template #arrowIconTemplate>
      <app-custom-arrow-icon></app-custom-arrow-icon>
    </ng-template>
  `,
  styles: [
    `
      .demo-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
      }

      .demo-header {
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 2px solid #e5e7eb;
      }

      .demo-header h1 {
        margin: 0 0 0.5rem 0;
        color: #111827;
        font-size: 2rem;
        font-weight: 700;
      }

      .demo-header p {
        margin: 0;
        color: #6b7280;
        font-size: 1.125rem;
        line-height: 1.5;
      }

      .demo-section {
        margin-bottom: 3rem;
        padding: 1.5rem;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        background: #fff;
      }

      .demo-section h2 {
        margin-top: 0;
        margin-bottom: 0.5rem;
        color: #111827;
        font-size: 1.5rem;
        font-weight: 600;
      }

      .demo-section p {
        margin-bottom: 1rem;
        color: #6b7280;
        line-height: 1.5;
      }

      .demo-controls {
        margin-bottom: 1rem;
      }

      .demo-info {
        font-size: 0.875rem;
        color: #374151;
        background: #f9fafb;
        padding: 0.5rem 0.75rem;
        border-radius: 4px;
        border-left: 3px solid #3b82f6;
      }

      /* Custom dropdown styles */
      :host ::ng-deep .custom-dropdown-style .tvsm-dropdown__trigger {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border: none;
        color: white;
      }

      :host ::ng-deep .custom-dropdown-style .tvsm-dropdown__trigger:hover {
        background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
      }

      :host ::ng-deep .custom-dropdown-style .tvsm-dropdown__display-text {
        color: white;
      }

      :host ::ng-deep .custom-dropdown-style .tvsm-dropdown__filter-icon,
      :host ::ng-deep .custom-dropdown-style .tvsm-dropdown__arrow {
        color: white;
      }

      /* Template icons styles */
      :host ::ng-deep .template-icons-style .tvsm-dropdown__trigger {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        border: none;
        color: white;
      }

      :host ::ng-deep .template-icons-style .tvsm-dropdown__trigger:hover {
        background: linear-gradient(135deg, #e879f9 0%, #ef4444 100%);
      }

      :host ::ng-deep .template-icons-style .tvsm-dropdown__display-text {
        color: white;
      }

      :host ::ng-deep .template-icons-style .tvsm-dropdown__filter-icon,
      :host ::ng-deep .template-icons-style .tvsm-dropdown__arrow {
        color: white;
      }

      :host ::ng-deep .template-icons-style .tvsm-dropdown__arrow--open svg {
        transform: rotate(180deg);
      }
    `,
  ],
})
export class DropdownDemoComponent {
  // Basic dropdown options
  basicOptions: DropdownOption[] = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
    { value: "pending", label: "Pending" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
  ];

  // Searchable dropdown options
  searchableOptions: DropdownOption[] = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
    { value: "option4", label: "Option 4" },
    { value: "option5", label: "Option 5" },
    { value: "option6", label: "Option 6" },
    { value: "option7", label: "Option 7" },
    { value: "option8", label: "Option 8" },
  ];

  // Multi-select dropdown options (matching your image)
  multiSelectOptions: DropdownOption[] = [
    { value: "option1", label: "Option 1", selected: false },
    { value: "option2", label: "Option 2", selected: true },
    { value: "option3", label: "Option 2", selected: true },
    { value: "option4", label: "Option 2", selected: true },
    { value: "option5", label: "Option 2", selected: true },
    { value: "option6", label: "Option 3", selected: false },
    { value: "option7", label: "Option 4", selected: false },
    { value: "option8", label: "Option 5", selected: false },
  ];

  // Selection tracking
  basicSelected: any = null;
  searchableSelected: any = null;
  multiSelected: any[] = [];
  customWidthSelected: any = null;
  customIconsSelected: any[] = [];
  templateIconsSelected: any = null;
  searchTerm = "";

  // Template references for custom icons
  @ViewChild("svgIconTemplate", { static: true })
  svgIconTemplate!: TemplateRef<unknown>;
  @ViewChild("imageIconTemplate", { static: true })
  imageIconTemplate!: TemplateRef<unknown>;
  @ViewChild("arrowIconTemplate", { static: true })
  arrowIconTemplate!: TemplateRef<unknown>;

  onBasicSelectionChange(value: any) {
    this.basicSelected = value;
    console.log("Basic selection changed:", value);
  }

  onSearchableSelectionChange(value: any) {
    this.searchableSelected = value;
    console.log("Searchable selection changed:", value);
  }

  onMultiSelectChange(values: any[]) {
    this.multiSelected = values;
    console.log("Multi-select changed:", values);
  }

  onCustomWidthChange(value: any) {
    this.customWidthSelected = value;
    console.log("Custom width selection changed:", value);
  }

  onCustomIconsChange(values: any[]) {
    this.customIconsSelected = values;
    console.log("Custom icons selection changed:", values);
  }

  onTemplateIconsChange(value: any) {
    this.templateIconsSelected = value;
    console.log("Template icons selection changed:", value);
  }

  onSearchChange(term: string) {
    this.searchTerm = term;
    console.log("Search term changed:", term);
  }
}
