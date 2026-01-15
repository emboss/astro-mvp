/**
 * ToggleButton Web Component
 * A reusable, framework-agnostic toggle button using native Web Component standards
 */

export class ToggleButton extends HTMLElement {
  private shadow: ShadowRoot;
  private state: boolean = false;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback(): void {
    this.render();
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    const button = this.shadow.querySelector('button');
    if (button) {
      button.addEventListener('click', () => this.toggle());
    }
  }

  private toggle(): void {
    this.state = !this.state;
    this.updateButton();
    this.dispatchChangeEvent();
  }

  private updateButton(): void {
    const button = this.shadow.querySelector('button');
    if (button) {
      button.textContent = this.state ? 'ON' : 'OFF';
      button.className = this.state ? 'toggle-btn active' : 'toggle-btn';
      button.setAttribute('aria-pressed', this.state.toString());
    }
  }

  private dispatchChangeEvent(): void {
    this.dispatchEvent(
      new CustomEvent('toggle-change', {
        detail: { state: this.state },
        bubbles: true,
        composed: true,
      })
    );
  }

  private render(): void {
    const label = this.getAttribute('label') || 'Toggle';

    this.shadow.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: inherit;
        }

        .container {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #374151;
        }

        .toggle-btn {
          padding: 0.5rem 1rem;
          border: 2px solid #e5e7eb;
          border-radius: 0.375rem;
          background-color: #f3f4f6;
          color: #374151;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 0.95rem;
        }

        .toggle-btn:hover {
          border-color: #3b82f6;
          background-color: #f0f9ff;
        }

        .toggle-btn.active {
          background-color: #3b82f6;
          color: white;
          border-color: #3b82f6;
        }

        .toggle-btn.active:hover {
          background-color: #2563eb;
          border-color: #2563eb;
        }

        .toggle-btn:focus {
          outline: 2px solid #3b82f6;
          outline-offset: 2px;
        }
      </style>

      <div class="container">
        <label>${label}</label>
        <button class="toggle-btn" aria-pressed="false">OFF</button>
      </div>
    `;
  }
}

// Register the Web Component globally
customElements.define('toggle-button', ToggleButton);
