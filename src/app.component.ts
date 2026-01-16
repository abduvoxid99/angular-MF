import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "angular-app-root",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="angular-app">
      <div class="angular-header">
        <h3>🅰️ Angular Komponenti</h3>
        <p class="status">✅ Yuklandi va ishlamoqda</p>
      </div>

      <div class="angular-content">
        <div class="counter-section">
          <h4>Hisoblagich</h4>
          <div class="counter">
            <button (click)="decrement()">-</button>
            <span class="count-value">{{ count }}</span>
            <button (click)="increment()">+</button>
          </div>
        </div>

        <div class="message-section">
          <h4>Xabar</h4>
          <input
            type="text"
            [value]="message"
            (input)="message = $any($event.target).value"
            placeholder="Xabarni kiriting..."
            class="message-input"
          />
          <p class="message-display">{{ message }}</p>
        </div>

        <div class="info-box">
          <p><strong>Bu komponent:</strong></p>
          <ul>
            <li>Port 3003 da ishlaydi</li>
            <li>Mustaqil deploy qilinishi mumkin</li>
            <li>Container ilovasi tomonidan yuklanadi</li>
            <li>Angular 16 ishlatadi</li>
            <li>TypeScript bilan yozilgan</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .angular-app {
        width: 100%;
      }

      .angular-header {
        margin-bottom: 20px;
        padding-bottom: 15px;
        border-bottom: 2px solid #dd0031;
      }

      .angular-header h3 {
        color: #dd0031;
        font-size: 1.3rem;
        margin-bottom: 5px;
      }

      .status {
        color: #4caf50;
        font-size: 0.9rem;
        font-weight: 500;
      }

      .angular-content {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .counter-section,
      .message-section {
        padding: 15px;
        background: white;
        border-radius: 8px;
        border: 1px solid #e0e0e0;
      }

      .counter-section h4,
      .message-section h4 {
        color: #333;
        margin-bottom: 15px;
        font-size: 1.1rem;
      }

      .counter {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
      }

      .counter button {
        width: 40px;
        height: 40px;
        border: none;
        background: #dd0031;
        color: white;
        font-size: 1.5rem;
        border-radius: 50%;
        cursor: pointer;
        transition: all 0.3s;
      }

      .counter button:hover {
        background: #c2002a;
        transform: scale(1.1);
      }

      .count-value {
        font-size: 2rem;
        font-weight: bold;
        color: #333;
        min-width: 60px;
        text-align: center;
      }

      .message-input {
        width: 100%;
        padding: 10px;
        border: 2px solid #dd0031;
        border-radius: 5px;
        font-size: 1rem;
        margin-bottom: 10px;
        outline: none;
        box-sizing: border-box;
      }

      .message-input:focus {
        border-color: #c2002a;
      }

      .message-display {
        padding: 10px;
        background: #fff3f5;
        border-radius: 5px;
        color: #333;
        font-weight: 500;
      }

      .info-box {
        padding: 15px;
        background: #ffeef0;
        border-radius: 8px;
        border-left: 4px solid #dd0031;
      }

      .info-box p {
        margin-bottom: 10px;
        color: #c2002a;
        font-weight: 500;
      }

      .info-box ul {
        margin-left: 20px;
        color: #555;
      }

      .info-box li {
        margin-bottom: 5px;
      }
    `,
  ],
})
export class AppComponent {
  count: number = 0;
  message: string = "Angular Mikrofrontend ishlamoqda! 🎉";

  increment(): void {
    this.count++;
  }

  decrement(): void {
    this.count--;
  }
}
