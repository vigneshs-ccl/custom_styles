import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { PaginationComponent } from "@Digital-mfg/mhi-ui-components";
import { DemoHeaderComponent } from "../components/demo-header.component";

@Component({
  selector: "app-pagination-demo",
  standalone: true,
  imports: [CommonModule, PaginationComponent, DemoHeaderComponent],
  template: `
    <div class="demo-container">
      <app-demo-header
        title="Pagination Component Demo"
        description="Comprehensive showcase of @Digital-mfg/mhi-ui-components Pagination variations"
      >
      </app-demo-header>

      <!-- Numbered Pagination Section -->
      <section class="demo-section">
        <h2>Numbered Pagination</h2>
        <p>
          Traditional pagination with page numbers, previous/next buttons, and
          first/last page navigation
        </p>
        <div class="pagination-demo">
          <tvsm-pagination
            [currentPage]="currentPage"
            [totalPages]="10"
            (pageChange)="onPageChange($event)"
          >
          </tvsm-pagination>
          <div class="demo-output">
            <p><strong>Current Page:</strong> {{ currentPage }}</p>
          </div>
        </div>
      </section>

      <!-- Detailed Pagination with Custom Buttons -->
      <section class="demo-section">
        <h2>Detailed Pagination (Custom Buttons)</h2>
        <p>Example of overriding Prev/Next buttons using templates.</p>
        <div class="pagination-demo">
          <ng-template #customPrev let-disabled="disabled" let-click="click">
            <button
              class="tvsm-pagination__btn"
              [disabled]="disabled"
              (click)="click()"
              aria-label="Previous page"
            >
              ‹ Previous
            </button>
          </ng-template>

          <ng-template #customNext let-disabled="disabled" let-click="click">
            <button
              class="tvsm-pagination__btn"
              [disabled]="disabled"
              (click)="click()"
              aria-label="Next page"
            >
              Next ›
            </button>
          </ng-template>

          <tvsm-pagination
            variant="detailed"
            [currentPage]="detailedPage"
            [totalItems]="detailedTotalItems"
            [pageSize]="detailedPageSize"
            [pageSizeOptions]="[10, 25, 50]"
            [prevButtonTemplate]="customPrev"
            [nextButtonTemplate]="customNext"
            (pageChange)="onDetailedPageChange($event)"
            (pageSizeChange)="onDetailedPageSizeChange($event)"
          >
          </tvsm-pagination>
        </div>
      </section>

      <!-- Detailed Pagination Section -->
      <section class="demo-section">
        <h2>Detailed Pagination</h2>
        <p>
          Shows range (e.g., 1–10 of 45), current page / total pages, and a
          records-per-page selector.
        </p>
        <div class="pagination-demo">
          <!-- Custom templates for prev/next -->
          <ng-template #prevTpl let-disabled="disabled" let-click="click">
            <button
              class="tvsm-pagination__btn"
              [disabled]="disabled"
              (click)="click()"
            >
              ‹
            </button>
          </ng-template>
          <ng-template #nextTpl let-disabled="disabled" let-click="click">
            <button
              class="tvsm-pagination__btn"
              [disabled]="disabled"
              (click)="click()"
            >
              ›
            </button>
          </ng-template>

          <tvsm-pagination
            variant="detailed"
            [currentPage]="detailedPage"
            [totalItems]="detailedTotalItems"
            [pageSize]="detailedPageSize"
            [pageSizeOptions]="[10, 25, 50]"
            [prevButtonTemplate]="prevTpl"
            [nextButtonTemplate]="nextTpl"
            (pageChange)="onDetailedPageChange($event)"
            (pageSizeChange)="onDetailedPageSizeChange($event)"
          >
          </tvsm-pagination>
          <div class="demo-output">
            <p>
              <strong>Range:</strong>
              {{ (detailedPage - 1) * detailedPageSize + 1 }}–{{
                Math.min(detailedPage * detailedPageSize, detailedTotalItems)
              }}
              of {{ detailedTotalItems }}
            </p>
            <p><strong>Page Size:</strong> {{ detailedPageSize }}</p>
          </div>
        </div>
      </section>

      <!-- Load More Pagination Section -->
      <section class="demo-section">
        <h2>Load More Pagination</h2>
        <p>
          Load more button that increments the current page and loads additional
          content
        </p>
        <div class="pagination-demo">
          <tvsm-pagination
            variant="load-more"
            [currentPage]="loadPage"
            (pageChange)="onLoadMore($event)"
          >
          </tvsm-pagination>
          <div class="demo-output">
            <p><strong>Loaded Pages:</strong> {{ loadPage }}</p>
          </div>
        </div>
      </section>

      <!-- Infinite Scroll Demo Section -->
      <section class="demo-section">
        <h2>Infinite Scroll Demo</h2>
        <p>
          Infinite scroll pagination that automatically loads more content when
          scrolling near the bottom of the items list. Scroll within the
          container below to see it in action!
        </p>
        <div class="pagination-demo">
          <div class="infinite-scroll-header">
            <h3>Infinite Scroll Container</h3>
            <p>Scroll within this container to load more items</p>
          </div>
          <div class="items">
            <div
              class="items-list"
              #itemsList
              (scroll)="onItemsListScroll($event)"
            >
              @for (item of items; track $index) {
              <div class="item">
                {{ item }}
              </div>
              } @if (isLoading) {
              <div class="loading-indicator">Loading more items...</div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- Theme Demonstration -->
      <section class="demo-section">
        <h2>Theme Demonstration</h2>
        <p>
          See how pagination adapts to different themes. Use the theme selector
          in the header to switch between Naked, Brand A, and Consumer themes
          and observe the color changes in the active page buttons.
        </p>

        <div class="theme-demo">
          <div class="theme-pagination">
            <h3>Theme-Aware Pagination</h3>
            <p>Active page colors change based on the selected theme:</p>
            <tvsm-pagination
              [currentPage]="themePage"
              [totalPages]="8"
              (pageChange)="onThemePageChange($event)"
            >
            </tvsm-pagination>
            <div class="theme-info">
              <p><strong>Current Page:</strong> {{ themePage }}</p>
              <p>
                <strong>Theme Colors:</strong> The active page button uses
                theme-specific primary colors
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Advanced Pagination Examples -->
      <section class="demo-section">
        <h2>Advanced Examples</h2>
        <p>Different pagination configurations for various use cases</p>

        <div class="pagination-grid">
          <div class="pagination-example">
            <h3>Small Pagination</h3>
            <tvsm-pagination
              [currentPage]="currentPage"
              [totalPages]="5"
              size="sm"
              (pageChange)="onPageChange($event)"
            >
            </tvsm-pagination>
          </div>

          <div class="pagination-example">
            <h3>Large Pagination</h3>
            <tvsm-pagination
              [currentPage]="currentPage"
              [totalPages]="20"
              size="lg"
              (pageChange)="onPageChange($event)"
            >
            </tvsm-pagination>
          </div>

          <div class="pagination-example">
            <h3>Without First/Last</h3>
            <tvsm-pagination
              [currentPage]="currentPage"
              [totalPages]="8"
              [showFirstLast]="false"
              (pageChange)="onPageChange($event)"
            >
            </tvsm-pagination>
          </div>
        </div>
      </section>

      <!-- Code Examples -->
      <section class="demo-section">
        <h2>Code Examples</h2>
        <div class="code-examples">
          <div class="code-block">
            <h3>Basic Numbered Pagination</h3>
            <pre><code>&lt;tvsm-pagination 
  [currentPage]="currentPage" 
  [totalPages]="10" 
  (pageChange)="onPageChange($event)"&gt;
&lt;/tvsm-pagination&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Load More Pagination</h3>
            <pre><code>&lt;tvsm-pagination 
  variant="load-more" 
  [currentPage]="loadPage" 
  (pageChange)="onLoadMore($event)"&gt;
&lt;/tvsm-pagination&gt;</code></pre>
          </div>

          <div class="code-block">
            <h3>Custom Infinite Scroll Implementation</h3>
            <pre><code>&lt;div class="items-list" #itemsList (scroll)="onItemsListScroll($event)"&gt;
  @for (item of items; track $index) {
    &lt;div class="item"&gt;
      Item content here
    &lt;/div&gt;
  }
  @if (isLoading) {
    &lt;div class="loading-indicator"&gt;
      Loading more items...
    &lt;/div&gt;
  }
&lt;/div&gt;</code></pre>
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

      .pagination-demo {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .infinite-scroll-header {
        text-align: center;
        margin-bottom: 1rem;
      }

      .infinite-scroll-header h3 {
        margin: 0 0 0.5rem 0;
        color: #495057;
        font-size: 1.1rem;
      }

      .infinite-scroll-header p {
        margin: 0;
        color: #6c757d;
        font-size: 0.9rem;
      }

      .demo-output {
        background: #e9ecef;
        padding: 1rem;
        border-radius: 0.375rem;
        border: 1px solid #ced4da;
        min-width: 200px;
        text-align: center;
      }

      .demo-output p {
        margin: 0;
        color: #495057;
      }

      .items {
        margin-top: 1rem;
        width: 100%;
      }

      .items h3 {
        color: #495057;
        margin-bottom: 1rem;
        font-size: 1.1rem;
      }

      .items-list {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 0.5rem;
        height: 100px;
        overflow-y: auto;
        border: 1px solid #dee2e6;
        border-radius: 0.375rem;
        padding: 1rem;
        background: white;
      }

      .item {
        padding: 0.5rem;
        background: #f8f9fa;
        border: 1px solid #e9ecef;
        border-radius: 0.25rem;
        font-size: 0.9rem;
        color: #495057;
      }

      .loading-indicator {
        padding: 1rem;
        text-align: center;
        color: #6c757d;
        font-style: italic;
        background: #e9ecef;
        border: 1px solid #dee2e6;
        border-radius: 0.25rem;
        margin-top: 0.5rem;
      }

      .pagination-grid {
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }

      .pagination-example {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
        padding: 1.5rem;
        background: white;
        border-radius: 0.5rem;
        border: 1px solid #dee2e6;
      }

      .pagination-example.many-pages {
        overflow: hidden;
      }

      .pagination-example.many-pages .items-list {
        overflow-y: auto;
        overflow-x: hidden;
      }

      .pagination-example h3 {
        margin: 0;
        color: #495057;
        font-size: 1rem;
      }

      .pagination-example h4 {
        margin: 0 0 1rem 0;
        color: #495057;
        font-size: 0.9rem;
      }

      .theme-demo {
        background: #f8f9fa;
        border: 1px solid #dee2e6;
        border-radius: 0.5rem;
        padding: 2rem;
        margin: 2rem 0;
      }

      .theme-pagination {
        text-align: center;
      }

      .theme-pagination h3 {
        margin: 0 0 1rem 0;
        color: #495057;
        font-size: 1.25rem;
      }

      .theme-pagination p {
        margin: 0 0 1.5rem 0;
        color: #6c757d;
      }

      .theme-info {
        margin-top: 1.5rem;
        padding: 1rem;
        background: white;
        border-radius: 0.375rem;
        border: 1px solid #e9ecef;
      }

      .theme-info p {
        margin: 0.5rem 0;
        color: #495057;
        font-size: 0.9rem;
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

        .pagination-example {
          padding: 1rem;
        }

        .theme-demo {
          padding: 1.5rem;
          margin: 1rem 0;
        }

        .theme-pagination h3 {
          font-size: 1.1rem;
        }

        .items-list {
          grid-template-columns: 1fr;
          height: 200px;
        }

        .pagination-example.many-pages .items-list {
          height: 200px;
        }
      }
    `,
  ],
})
export class PaginationDemoComponent implements AfterViewInit, OnDestroy {
  // Pagination state
  currentPage = 1;
  loadPage = 1;
  themePage = 3; // For theme demonstration

  // Detailed demo state
  detailedPage = 1;
  detailedTotalItems = 45;
  detailedPageSize = 10;
  Math = Math;
  items: string[] = [];
  isLoading = false;
  private scrollThreshold = 100; // Load more when 100px from bottom

  @ViewChild("itemsList") itemsListRef!: ElementRef<HTMLDivElement>;

  constructor() {
    // Initialize with some demo items
    this.initializeItems();
  }

  ngAfterViewInit() {
    // Set up scroll listener for infinite scroll
    this.setupInfiniteScroll();
  }

  ngOnDestroy() {
    // Clean up any listeners if needed
  }

  onPageChange(page: number) {
    this.currentPage = page;
    console.log("Page changed to:", page);
  }

  onLoadMore(page: number) {
    this.loadPage = page;
    console.log("Load more page:", page);
  }

  onThemePageChange(page: number) {
    this.themePage = page;
    console.log("Theme page changed to:", page);
  }

  onDetailedPageChange(page: number) {
    this.detailedPage = page;
  }

  onDetailedPageSizeChange(size: number) {
    this.detailedPageSize = size;
    this.detailedPage = 1; // reset in demo
  }

  onItemsListScroll(event: Event) {
    const element = event.target as HTMLDivElement;
    const scrollTop = element.scrollTop;
    const scrollHeight = element.scrollHeight;
    const clientHeight = element.clientHeight;

    // Check if we're near the bottom of the scrollable container
    const isNearBottom =
      scrollTop + clientHeight >= scrollHeight - this.scrollThreshold;

    if (isNearBottom && !this.isLoading) {
      this.loadMoreItems();
    }
  }

  private setupInfiniteScroll() {
    // This method can be used for additional setup if needed
    // The scroll event is already bound in the template
  }

  private async loadMoreItems() {
    if (this.isLoading) return;

    this.isLoading = true;

    // Simulate loading delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Add new items
    const currentItemCount = this.items.length;
    for (let i = 1; i <= 3; i++) {
      this.items.push(`Item ${currentItemCount + i}`);
    }

    this.isLoading = false;
    console.log("Loaded more items. Total items:", this.items.length);
  }

  private initializeItems() {
    // Initialize with enough items to enable scrolling
    for (let i = 1; i <= 15; i++) {
      this.items.push(`Item ${i}`);
    }
  }
}
