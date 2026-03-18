class MyCard extends HTMLElement {
  static #styles = `
    .card {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 16px;
      font-family: system-ui, -apple-system, sans-serif;
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      max-width: 400px;
    }

    .card-header {
      margin-bottom: 12px;
      border-bottom: 1px solid #f0f0f0;
      padding-bottom: 8px;
    }

    /* Стиль для header */
    .card-header ::slotted([slot="header"]) {
      font-size: 1.25rem;
      font-weight: 600;
      color: #333;
      margin: 0;
    }

    /* Стиль для sub-header */
    .card-header ::slotted([slot="sub-header"]) {
      font-size: 0.9rem;
      color: #666;
      margin-top: 4px;
    }

    /* Заглушки по умолчанию */
    .header {
      font-size: 1.25rem;
      font-weight: 600;
      color: #333;
      display: block;
    }

    .sub-header {
      font-size: 0.9rem;
      color: #666;
      display: block;
      margin-top: 4px;
    }

    .card-content {
      margin-bottom: 12px;
      line-height: 1.5;
      color: #444;
    }

    .card-footer {
      border-top: 1px solid #f0f0f0;
      padding-top: 12px;
      font-size: 0.9rem;
      color: #888;
    }

    .card-footer ::slotted([slot="footer"]) {
      color: #666;
    }
  `;

  static #template = (() => {
    const template = document.createElement("template");
    template.innerHTML = `
      <style>${MyCard.#styles}</style>
      <section class="card">
        <div class="card-header">
          <slot name="header">
            <span class="header">Заголовок</span>
          </slot>
          <slot name="sub-header">
            <span class="sub-header">Подзаголовок</span>
          </slot>
        </div>
        <div class="card-content">
          <slot></slot>
        </div>
        <div class="card-footer">
          <slot name="footer"></slot>
        </div>
      </section>
    `;
    return template;
  })();

  static observedAttributes = ["header", "sub-header"];

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(MyCard.#template.content.cloneNode(true));
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "header") {
      this.#updateHeader(newValue);
    }
    if (name === "sub-header") {
      this.#updateSubHeader(newValue);
    }
  }

  #updateHeader(value) {
    const defaultHeader = this.shadowRoot?.querySelector(".header");
    if (defaultHeader) {
      defaultHeader.textContent = value || "Заголовок";
    }
  }

  #updateSubHeader(value) {
    const defaultSubHeader = this.shadowRoot?.querySelector(".sub-header");
    if (defaultSubHeader) {
      defaultSubHeader.textContent = value || "Подзаголовок";
    }
  }
}

// Регистрируем компонент
customElements.define("my-card", MyCard);
