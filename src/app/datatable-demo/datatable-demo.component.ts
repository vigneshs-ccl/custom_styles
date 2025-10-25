import { Component, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import {
  DataTableColumn,
  DataTableComponent,
} from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";

@Component({
  selector: "app-datatable-demo",
  standalone: true,
  imports: [CommonModule, FormsModule, DataTableComponent, DemoHeaderComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="DataTable Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components DataTable variations"
      >
      </app-demo-header>

      <!-- Basic DataTable Demo -->
      <section class="demo-section">
        <h2>Basic DataTable</h2>
        <p>Simple data table with static rows displaying user information.</p>
        <tvsm-datatable [columns]="basicColumns" [rows]="basicRows">
        </tvsm-datatable>
      </section>

      <!-- DataTable with Pagination Demo -->
      <section class="demo-section">
        <h2>DataTable with Pagination</h2>
        <p>
          Data table with pagination controls. Click page numbers to navigate.
        </p>
        <tvsm-datatable
          [columns]="paginationColumns"
          [rows]="getCurrentPageData()"
          [striped]="true"
        >
        </tvsm-datatable>
        <div class="pagination-controls">
          @for (page of paginationPages; track page) {
          <button
            (click)="handlePageChange(page)"
            [class.active]="currentPage === page"
            class="page-btn"
          >
            {{ page }}
          </button>
          }
        </div>
        <p class="demo-info">
          Current Page: {{ currentPage }} of {{ totalPages }} (Showing
          {{ getCurrentPageData().length }} of {{ paginatedRows.length }} rows)
        </p>
      </section>

      <!-- DataTable with Sorting Demo -->
      <section class="demo-section">
        <h2>DataTable with Sorting</h2>
        <p>
          Data table with sortable headers. Click a header to cycle through
          Asc/Desc/None.
        </p>
        <tvsm-datatable
          [columns]="sortableColumns"
          [rows]="sortedRows"
          [bordered]="true"
          [clientSort]="true"
          (sortChange)="onHeaderSort($event)"
        >
        </tvsm-datatable>
        <div class="sort-controls">
          <button (click)="handleSort('name', 'asc')" class="sort-btn">
            Sort by Name (A-Z)
          </button>
          <button (click)="handleSort('name', 'desc')" class="sort-btn">
            Sort by Name (Z-A)
          </button>
          <button (click)="handleSort('email', 'asc')" class="sort-btn">
            Sort by Email (A-Z)
          </button>
          <button (click)="handleSort('email', 'desc')" class="sort-btn">
            Sort by Email (Z-A)
          </button>
        </div>
        <p class="demo-info">
          Last Sort: {{ lastSortColumn }} ({{ lastSortDirection }})
        </p>
      </section>

      <!-- Server Sorting + Pagination Demo -->
      <section class="demo-section">
        <h2>Server Sorting + Pagination</h2>
        <p>
          Simulated server-side sorting with pagination. The table emits sort
          changes; we refetch the current page from the server.
        </p>
        <tvsm-datatable
          [columns]="serverColumns"
          [rows]="serverRows"
          [bordered]="true"
          [clientSort]="false"
          (sortChange)="onServerSort($event)"
        >
        </tvsm-datatable>
        <div class="pagination-controls">
          @for (page of serverPages; track page) {
          <button
            (click)="onServerPageChange(page)"
            [class.active]="serverPage === page"
            class="page-btn"
          >
            {{ page }}
          </button>
          }
        </div>
        <p class="demo-info">
          Server State → Page: {{ serverPage }} / {{ serverTotalPages }} ·
          PageSize: {{ serverPageSize }} · Sort:
          {{ serverSort.id || "none" }} ({{ serverSort.direction || "none" }}) ·
          Total: {{ serverTotal }}
        </p>
      </section>

      <!-- Multi-level Headers Demo -->
      <section class="demo-section">
        <h2>Multi-level Headers with Individual Borders</h2>
        <p>
          Data table with multi-level headers showing "Slots" as parent header
          spanning Total, Available, and Booked columns. Only the Slots columns
          have borders while other columns remain borderless.
        </p>
        <tvsm-datatable
          [columns]="multiLevelColumns"
          [rows]="multiLevelRows"
          [bordered]="false"
          [clientSort]="true"
          (sortChange)="onHeaderSort($event)"
        >
        </tvsm-datatable>
        <p class="demo-info">
          Multi-level headers with individual border control - only Slots
          columns have borders
        </p>
      </section>

      <!-- DataTable with Actions Demo -->
      <section class="demo-section">
        <h2>DataTable with Actions</h2>
        <p>Data table with action buttons for each row.</p>
        <tvsm-datatable
          [columns]="actionColumns"
          [rows]="actionRows"
          [compact]="true"
        >
        </tvsm-datatable>
        <p class="demo-info">
          Last Action: {{ lastAction }} on {{ lastActionRow }}
        </p>
      </section>

      <!-- Interactive Demo -->
      <section class="demo-section">
        <h2>Interactive Configuration</h2>
        <p>Configure table appearance and behavior.</p>
        <div class="config-controls">
          <label>
            <input
              type="checkbox"
              [(ngModel)]="configStriped"
              (change)="updateConfig()"
            />
            Striped rows
          </label>
          <label>
            <input
              type="checkbox"
              [(ngModel)]="configBordered"
              (change)="updateConfig()"
            />
            Bordered table
          </label>
          <label>
            <input
              type="checkbox"
              [(ngModel)]="configCompact"
              (change)="updateConfig()"
            />
            Compact spacing
          </label>
        </div>
        <tvsm-datatable
          [columns]="configColumns"
          [rows]="configRows"
          [striped]="configStriped"
          [bordered]="configBordered"
          [compact]="configCompact"
        >
        </tvsm-datatable>
      </section>

      <!-- Custom Template Demo -->
      <section class="demo-section">
        <h2>DataTable with Custom Cell Template</h2>
        <p>
          Data table demonstrating custom cell templates and dynamic styling.
        </p>
        <tvsm-datatable
          [columns]="columns"
          [rows]="rows"
          [striped]="true"
        ></tvsm-datatable>

        <ng-template #statusTemplate let-value let-row="row">
          <span
            [class.text-success]="value === 'Active'"
            [class.text-danger]="value !== 'Active'"
          >
            {{ value }}
          </span>
        </ng-template>
      </section>

      <!-- Code Examples -->
      <section class="demo-section">
        <h2>Code Examples</h2>

        <div class="code-example">
          <h3>Basic DataTable</h3>
          <pre><code>&lt;tvsm-datatable 
  [columns]="columns" 
  [rows]="rows"&gt;
&lt;/tvsm-datatable&gt;</code></pre>
        </div>

        <div class="code-example">
          <h3>DataTable with Styling</h3>
          <pre><code>&lt;tvsm-datatable 
  [columns]="columns" 
  [rows]="rows"
  [striped]="true"
  [bordered]="true"
  [compact]="false"&gt;
&lt;/tvsm-datatable&gt;</code></pre>
        </div>

        <div class="code-example">
          <h3>Column Definition</h3>
          <pre><code>columns: DataTableColumn[] = [
  {{ '{' }} id: 'id', label: 'ID', width: '80px' {{ '}' }},
  {{ '{' }} id: 'name', label: 'Name' {{ '}' }},
  {{ '{' }} id: 'email', label: 'Email' {{ '}' }},
  {{ '{' }} id: 'status', label: 'Status', width: '100px' {{ '}' }}
];</code></pre>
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

      .demo-section h3 {
        margin: 1.5rem 0 0.5rem 0;
        color: #495057;
        font-size: 1.2rem;
      }

      .demo-section p {
        color: #6c757d;
        margin-bottom: 1.5rem;
      }

      .pagination-controls {
        display: flex;
        gap: 0.5rem;
        margin: 1rem 0;
        justify-content: center;
      }

      .page-btn {
        padding: 0.5rem 1rem;
        border: 1px solid #ced4da;
        background: white;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.2s;
      }

      .page-btn:hover {
        background: #f8f9fa;
        border-color: #007bff;
      }

      .page-btn.active {
        background: #007bff;
        color: white;
        border-color: #007bff;
      }

      .sort-controls {
        display: flex;
        gap: 0.5rem;
        margin: 1rem 0;
        flex-wrap: wrap;
      }

      .sort-btn {
        padding: 0.5rem 1rem;
        border: 1px solid #28a745;
        background: white;
        color: #28a745;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.2s;
        font-size: 0.9rem;
      }

      .sort-btn:hover {
        background: #28a745;
        color: white;
      }

      .config-controls {
        display: flex;
        gap: 1rem;
        margin: 1rem 0;
        flex-wrap: wrap;
      }

      .config-controls label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
        font-weight: 500;
      }

      .config-controls input[type="checkbox"] {
        width: 1.2rem;
        height: 1.2rem;
      }

      .demo-info {
        margin-top: 1rem;
        padding: 0.75rem;
        background: #e7f3ff;
        border: 1px solid #b3d9ff;
        border-radius: 4px;
        color: #0066cc;
        font-weight: 500;
      }

      .code-example {
        margin: 1.5rem 0;
      }

      .code-example pre {
        background: #f8f9fa;
        border: 1px solid #e9ecef;
        border-radius: 4px;
        padding: 1rem;
        overflow-x: auto;
        margin: 0.5rem 0;
      }

      .code-example code {
        font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
        font-size: 0.9rem;
        color: #495057;
      }

      @media (max-width: 768px) {
        .demo-container {
          padding: 1rem;
        }

        .header-content {
          flex-direction: column;
          align-items: flex-start;
        }

        .theme-selector {
          align-self: flex-end;
        }

        .sort-controls {
          flex-direction: column;
        }

        .config-controls {
          flex-direction: column;
        }
      }
    `,
  ],
})
export class DataTableDemoComponent {
  @ViewChild("statusTemplate", { static: true }) statusTemplate!: any;

  // Custome Template Example
  rows = [
    { id: 1, name: "John Doe", status: "Active", profile: "john" },
    { id: 2, name: "Jane Smith", status: "Inactive", profile: "jane" },
  ];

  columns: DataTableColumn[] = [];

  ngOnInit() {
    this.columns = [
      { id: "name", label: "Name" },
      {
        id: "status",
        label: "Status",
        template: this.statusTemplate,
        className: (row: Record<string, any>) =>
          row["status"] === "Active" ? "bg-light-green" : "bg-light-red",
        style: (row: Record<string, any>) => ({
          cursor: "pointer",
          color: row["status"] === "Active" ? "green" : "red",
        }),
        onClick: (row: Record<string, any>, value: any) =>
          alert(`${row["name"]} is ${value}`),
      },
      {
        id: "profile",
        label: "Profile Link",
        link: (row) => `/profile/${row["profile"]}`,
        className: "link-cell",
      },
    ];
    // Initialize server demo as well
    this.fetchServerPage();
  }

  // Basic DataTable
  basicColumns: DataTableColumn[] = [
    { id: "id", label: "ID", width: "80px" },
    { id: "name", label: "Name" },
    { id: "email", label: "Email" },
    { id: "status", label: "Status", width: "100px" },
  ];

  basicRows = [
    { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Active" },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob@example.com",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Alice Brown",
      email: "alice@example.com",
      status: "Active",
    },
    {
      id: 5,
      name: "Charlie Wilson",
      email: "charlie@example.com",
      status: "Pending",
    },
  ];

  // Pagination DataTable
  paginationColumns: DataTableColumn[] = [
    { id: "id", label: "ID", width: "60px" },
    { id: "name", label: "Full Name" },
    { id: "email", label: "Email Address" },
    { id: "department", label: "Department" },
    { id: "status", label: "Status", width: "100px" },
  ];

  paginatedRows = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      department: "Engineering",
      status: "Active",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      department: "Marketing",
      status: "Active",
    },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob@example.com",
      department: "Sales",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Alice Brown",
      email: "alice@example.com",
      department: "HR",
      status: "Active",
    },
    {
      id: 5,
      name: "Charlie Wilson",
      email: "charlie@example.com",
      department: "Finance",
      status: "Pending",
    },
    {
      id: 6,
      name: "Diana Prince",
      email: "diana@example.com",
      department: "Engineering",
      status: "Active",
    },
    {
      id: 7,
      name: "Eve Adams",
      email: "eve@example.com",
      department: "Marketing",
      status: "Active",
    },
    {
      id: 8,
      name: "Frank Miller",
      email: "frank@example.com",
      department: "Sales",
      status: "Inactive",
    },
    {
      id: 9,
      name: "Grace Lee",
      email: "grace@example.com",
      department: "HR",
      status: "Active",
    },
    {
      id: 10,
      name: "Henry Davis",
      email: "henry@example.com",
      department: "Finance",
      status: "Pending",
    },
  ];

  currentPage = 1;
  itemsPerPage = 3; // Show 3 rows per page
  totalPages = 0;
  paginationPages: number[] = [];

  // Sorting DataTable
  sortableColumns: DataTableColumn[] = [
    {
      id: "id",
      label: "ID",
      width: "60px",
      sortable: true,
      accessor: (r) => Number((r as any)["id"]),
    },
    { id: "name", label: "Name", sortable: true },
    { id: "email", label: "Email", sortable: true },
    { id: "role", label: "Role", sortable: true },
    { id: "status", label: "Status", width: "100px", sortable: true },
  ];

  sortedRows = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@example.com",
      role: "Manager",
      status: "Active",
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob@example.com",
      role: "Developer",
      status: "Active",
    },
    {
      id: 3,
      name: "Charlie Brown",
      email: "charlie@example.com",
      role: "Designer",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Diana Wilson",
      email: "diana@example.com",
      role: "Analyst",
      status: "Active",
    },
    {
      id: 5,
      name: "Eve Davis",
      email: "eve@example.com",
      role: "Tester",
      status: "Pending",
    },
    {
      id: 6,
      name: "Frank Miller",
      email: "frank@example.com",
      role: "Manager",
      status: "Active",
    },
    {
      id: 7,
      name: "Grace Lee",
      email: "grace@example.com",
      role: "Developer",
      status: "Active",
    },
    {
      id: 8,
      name: "Henry Adams",
      email: "henry@example.com",
      role: "Designer",
      status: "Inactive",
    },
  ];

  lastSortColumn = "name";
  lastSortDirection = "asc";

  // Actions DataTable
  actionColumns: DataTableColumn[] = [
    { id: "id", label: "ID", width: "60px" },
    { id: "name", label: "Name" },
    { id: "email", label: "Email" },
    { id: "actions", label: "Actions", width: "150px" },
  ];

  actionRows = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      actions: "Edit | Delete",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      actions: "Edit | Delete",
    },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob@example.com",
      actions: "Edit | Delete",
    },
    {
      id: 4,
      name: "Alice Brown",
      email: "alice@example.com",
      actions: "Edit | Delete",
    },
    {
      id: 5,
      name: "Charlie Wilson",
      email: "charlie@example.com",
      actions: "Edit | Delete",
    },
  ];

  lastAction = "";
  lastActionRow = "";

  // Interactive Configuration
  configColumns: DataTableColumn[] = [
    { id: "id", label: "ID", width: "60px" },
    { id: "name", label: "Name" },
    { id: "email", label: "Email" },
    { id: "status", label: "Status", width: "100px" },
  ];

  configRows = [
    { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Active" },
    {
      id: 3,
      name: "Bob Johnson",
      email: "bob@example.com",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Alice Brown",
      email: "alice@example.com",
      status: "Active",
    },
    {
      id: 5,
      name: "Charlie Wilson",
      email: "charlie@example.com",
      status: "Pending",
    },
  ];

  configStriped = false;
  configBordered = false;
  configCompact = false;

  constructor() {
    // Initialize pagination
    this.totalPages = Math.ceil(this.paginatedRows.length / this.itemsPerPage);
    this.paginationPages = Array.from(
      { length: this.totalPages },
      (_, i) => i + 1
    );
  }

  handlePageChange(page: number) {
    this.currentPage = page;
    console.log("Page changed to:", page);
  }

  getCurrentPageData() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.paginatedRows.slice(startIndex, endIndex);
  }

  handleSort(column: string, direction: string) {
    this.lastSortColumn = column;
    this.lastSortDirection = direction;
    console.log("Sort by:", column, "Direction:", direction);

    // Simple sorting logic for demo
    this.sortedRows = [...this.sortedRows].sort((a, b) => {
      const aVal = (a as any)[column] as string;
      const bVal = (b as any)[column] as string;

      if (direction === "asc") {
        return aVal.localeCompare(bVal);
      } else {
        return bVal.localeCompare(aVal);
      }
    });
  }

  onHeaderSort(evt: { id: string; direction: "asc" | "desc" | "" }) {
    this.lastSortColumn = evt.id || "none";
    this.lastSortDirection = evt.direction || "none";
  }

  // --- Server sorting + pagination (simulated) ---
  serverColumns: DataTableColumn[] = [
    {
      id: "id",
      label: "ID",
      width: "60px",
      sortable: true,
      accessor: (r) => Number((r as any)["id"]),
    },
    { id: "name", label: "Name", sortable: true },
    { id: "email", label: "Email", sortable: true },
    { id: "role", label: "Role", sortable: true },
    { id: "status", label: "Status", width: "100px", sortable: true },
  ];

  serverAllRows = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@example.com",
      role: "Manager",
      status: "Active",
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob@example.com",
      role: "Developer",
      status: "Active",
    },
    {
      id: 3,
      name: "Charlie Brown",
      email: "charlie@example.com",
      role: "Designer",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Diana Wilson",
      email: "diana@example.com",
      role: "Analyst",
      status: "Active",
    },
    {
      id: 5,
      name: "Eve Davis",
      email: "eve@example.com",
      role: "Tester",
      status: "Pending",
    },
    {
      id: 6,
      name: "Frank Miller",
      email: "frank@example.com",
      role: "Manager",
      status: "Active",
    },
    {
      id: 7,
      name: "Grace Lee",
      email: "grace@example.com",
      role: "Developer",
      status: "Active",
    },
    {
      id: 8,
      name: "Henry Adams",
      email: "henry@example.com",
      role: "Designer",
      status: "Inactive",
    },
    {
      id: 9,
      name: "Ivy Carter",
      email: "ivy@example.com",
      role: "Analyst",
      status: "Active",
    },
    {
      id: 10,
      name: "Jack White",
      email: "jack@example.com",
      role: "Tester",
      status: "Pending",
    },
  ];

  serverRows: any[] = [];
  serverTotal = this.serverAllRows.length;
  serverPage = 1;
  serverPageSize = 5;
  serverTotalPages = Math.ceil(this.serverTotal / this.serverPageSize);
  serverPages: number[] = Array.from(
    { length: this.serverTotalPages },
    (_, i) => i + 1
  );
  serverSort: { id?: string; direction?: "asc" | "desc" } = {
    id: "id",
    direction: "asc",
  };

  // --- Multi-level Headers Demo ---
  multiLevelColumns: DataTableColumn[] = [
    {
      id: "siNo",
      label: "SI No",
      width: "80px",
      sortable: true,
      align: "center",
    },
    {
      id: "coachId",
      label: "Coach Id",
      width: "100px",
      sortable: true,
      align: "left",
    },
    { id: "coachName", label: "Coach Name", sortable: true, align: "left" },
    { id: "coachType", label: "Coach Type", sortable: true, align: "left" },
    {
      id: "completedSessions",
      label: "Completed Sessions",
      width: "150px",
      sortable: true,
      align: "center",
    },
    {
      id: "createdOn",
      label: "Created On",
      width: "120px",
      sortable: true,
      align: "center",
    },
    {
      id: "totalSlots",
      label: "Total",
      width: "80px",
      sortable: true,
      parentHeader: "Slots",
      align: "center",
      borders: { left: true, right: true, top: true, bottom: true },
    },
    {
      id: "availableSlots",
      label: "Available",
      width: "100px",
      sortable: true,
      parentHeader: "Slots",
      align: "center",
      borders: { left: true, right: true, top: true, bottom: true },
    },
    {
      id: "bookedSlots",
      label: "Booked",
      width: "80px",
      sortable: true,
      parentHeader: "Slots",
      align: "center",
      borders: { left: true, right: true, top: true, bottom: true },
    },
    {
      id: "status",
      label: "Status",
      width: "100px",
      sortable: true,
      align: "center",
    },
    { id: "actions", label: "Actions", width: "120px", align: "center" },
  ];

  multiLevelRows = [
    {
      siNo: 1,
      coachId: "C01XX",
      coachName: "John Doe",
      coachType: "Yoga Instructor",
      completedSessions: 200,
      createdOn: "15-01-2024",
      totalSlots: 200,
      availableSlots: 100,
      bookedSlots: 100,
      status: "Active",
      actions: "Edit | Delete",
    },
    {
      siNo: 2,
      coachId: "C02YY",
      coachName: "Jane Smith",
      coachType: "Pilates Instructor",
      completedSessions: 150,
      createdOn: "20-01-2024",
      totalSlots: 150,
      availableSlots: 75,
      bookedSlots: 75,
      status: "Active",
      actions: "Edit | Delete",
    },
    {
      siNo: 3,
      coachId: "C03ZZ",
      coachName: "Bob Johnson",
      coachType: "Personal Trainer",
      completedSessions: 300,
      createdOn: "10-01-2024",
      totalSlots: 300,
      availableSlots: 200,
      bookedSlots: 100,
      status: "Active",
      actions: "Edit | Delete",
    },
  ];

  onServerSort(evt: { id: string; direction: "asc" | "desc" | "" }) {
    this.serverSort = {
      id: evt.id || undefined,
      direction: (evt.direction || undefined) as any,
    };
    this.serverPage = 1;
    this.fetchServerPage();
  }

  onServerPageChange(page: number) {
    this.serverPage = page;
    this.fetchServerPage();
  }

  fetchServerPage() {
    // Simulate API server-side sort + paginate
    const sortId = this.serverSort.id;
    const direction = this.serverSort.direction;
    let data = [...this.serverAllRows];
    if (sortId && direction) {
      data.sort((a: any, b: any) => {
        const va = a[sortId];
        const vb = b[sortId];
        if (va == null && vb == null) return 0;
        if (va == null) return -1;
        if (vb == null) return 1;
        if (va < vb) return -1;
        if (va > vb) return 1;
        return 0;
      });
      if (direction === "desc") data.reverse();
    }
    const start = (this.serverPage - 1) * this.serverPageSize;
    const end = start + this.serverPageSize;
    this.serverRows = data.slice(start, end);
  }

  handleAction(action: string, row: any) {
    this.lastAction = action;
    this.lastActionRow = row.name;
    console.log("Action:", action, "Row:", row);
  }

  updateConfig() {
    console.log("Configuration updated:", {
      striped: this.configStriped,
      bordered: this.configBordered,
      compact: this.configCompact,
    });
  }
}
