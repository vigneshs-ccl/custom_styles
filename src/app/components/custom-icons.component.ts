import { Component } from '@angular/core';

@Component({
  selector: 'app-custom-svg-icon',
  standalone: true,
  template: `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.35-4.35"></path>
    </svg>
  `,
  styles: [`
    svg {
      color: inherit;
    }
  `]
})
export class CustomSvgIconComponent {}

@Component({
  selector: 'app-custom-image-icon',
  standalone: true,
  template: `
    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiI+PGNpcmNsZSBjeD0iMTEiIGN5PSIxMSIgcj0iOCI+PC9jaXJjbGU+PHBhdGggZD0ibTIxIDIxLTQuMzUtNC4zNSI+PC9wYXRoPjwvc3ZnPg==" 
         alt="Search" 
         style="width: 16px; height: 16px;">
  `
})
export class CustomImageIconComponent {}

@Component({
  selector: 'app-custom-arrow-icon',
  standalone: true,
  template: `
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="6,9 12,15 18,9"></polyline>
    </svg>
  `,
  styles: [`
    svg {
      color: inherit;
      transition: transform 0.2s ease;
    }
  `]
})
export class CustomArrowIconComponent {}

