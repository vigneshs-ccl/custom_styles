import { Injectable } from '@angular/core';

type ThemeName = 'naked' | 'brandA' | 'consumer';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private currentLink?: HTMLLinkElement;

  async setTheme(theme: ThemeName): Promise<void> {
    const head = document.head;
    const href = this.getThemeHref(theme);

    if (!href) return;

    // Ensure tokens are present once
    if (!document.querySelector('link[data-tokens]')) {
      const tokens = document.createElement('link');
      tokens.rel = 'stylesheet';
      tokens.href = '/assets/mhi/tokens.css';
      tokens.dataset['tokens'] = 'true';
      head.prepend(tokens);
    }

    // Clear existing themed nodes (link or style)
    document.querySelectorAll('link[data-theme], style[data-theme]')
      .forEach(el => el.remove());

    if (theme === 'brandA' || theme === 'naked' || theme === 'consumer') {
      // Brand, Naked, and Consumer CSS use :host. Fetch and rewrite to :root so globals apply.
      const css = await fetch(href).then(r => r.text()).catch(() => '');
      if (css) {
        // Replace :host with :root AND add component-specific selectors
        let rewritten = css.replace(/:host/g, ':root');
        
        // Also apply to component selectors to ensure inheritance
        const componentSelectors = [
          'tvsm-toast',
          'tvsm-pagination',
          'tvsm-button',
          'tvsm-modal',
          'tvsm-alert',
          'tvsm-input',
          'tvsm-select',
          'tvsm-textarea',
          'tvsm-datatable',
          'tvsm-loading',
          'tvsm-badge',
          'tvsm-searchbar',
          'tvsm-form-field-wrapper',
          'tvsm-date-field'
        ];
        
        // Extract CSS variables from :root
        const rootMatch = rewritten.match(/:root\s*\{([^}]+)\}/);
        if (rootMatch) {
          const variables = rootMatch[1];
          const componentCSS = componentSelectors.map(selector => 
            `${selector} { ${variables} }`
          ).join('\n');
          rewritten += '\n' + componentCSS;
          
          // Also add specific component class overrides
          const specificCSS = `
            .tvsm-toast--info { background: var(--color-primary-default, #2563eb) !important; }
            .tvsm-toast--success { background: var(--color-success-default, #16a34a) !important; }
            .tvsm-toast--warning { background: var(--color-warning-default, #f59e0b) !important; }
            .tvsm-toast--error { background: var(--color-error-default, #dc2626) !important; }
            .tvsm-pagination__btn.active { background: var(--color-primary-default, #0055ff) !important; }
            .tvsm-pagination__btn:hover:not(.active):not(:disabled) { background: var(--color-primary-default, #0055ff) !important; }
          `;
          rewritten += '\n' + specificCSS;
        }
        
        const styleEl = document.createElement('style');
        styleEl.dataset['theme'] = theme;
        styleEl.textContent = rewritten;
        head.appendChild(styleEl);
        console.log(`Theme ${theme} applied:`, rewritten.substring(0, 200) + '...');
        
        // Debug: Check if CSS variables are applied
        setTimeout(() => {
          const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--color-primary-default');
          console.log(`Current --color-primary-default: ${primaryColor}`);
        }, 100);
      } else {
        console.error(`Failed to load theme ${theme} from ${href}`);
      }
      return;
    }

    // Default: attach as link tag
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.dataset['theme'] = theme;
    head.appendChild(link);
    this.currentLink = link;
  }

  private getThemeHref(theme: ThemeName): string | undefined {
    // Served as static assets under /assets/mhi with cache-busting
    const timestamp = Date.now();
    switch (theme) {
      case 'naked':
        return `/assets/mhi/naked.css?v=${timestamp}`;
      case 'brandA':
        return `/assets/mhi/brandA.css?v=${timestamp}`;
      case 'consumer':
        return `/assets/mhi/consumer.css?v=${timestamp}`;
      default:
        return undefined;
    }
  }
}


