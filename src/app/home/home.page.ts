import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

type Operator = '+' | '-' | '*' | '/';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class HomePage {
  display = '0';

  private firstNumber: number | null = null;
  private operator: Operator | null = null;
  private waitingForSecondNumber = false;

  pressNumber(number: string) {
    if (this.display === 'Error' || this.waitingForSecondNumber) {
      this.display = number;
      this.waitingForSecondNumber = false;
      return;
    }

    this.display = this.display === '0' ? number : this.display + number;
  }

  pressDecimal() {
    if (this.display === 'Error' || this.waitingForSecondNumber) {
      this.display = '0.';
      this.waitingForSecondNumber = false;
      return;
    }

    if (!this.display.includes('.')) {
      this.display += '.';
    }
  }

  chooseOperator(nextOperator: Operator) {
    if (this.display === 'Error') {
      return;
    }

    if (this.operator && !this.waitingForSecondNumber) {
      this.calculate();
    }

    this.firstNumber = Number(this.display);
    this.operator = nextOperator;
    this.waitingForSecondNumber = true;
  }

  calculate() {
    if (this.firstNumber === null || this.operator === null || this.waitingForSecondNumber) {
      return;
    }

    const secondNumber = Number(this.display);
    let result: number;

    switch (this.operator) {
      case '+':
        result = this.firstNumber + secondNumber;
        break;
      case '-':
        result = this.firstNumber - secondNumber;
        break;
      case '*':
        result = this.firstNumber * secondNumber;
        break;
      case '/':
        if (secondNumber === 0) {
          this.display = 'Error';
          this.clearCalculation();
          return;
        }
        result = this.firstNumber / secondNumber;
        break;
    }

    this.display = String(Number(result.toFixed(10)));
    this.clearCalculation();
  }

  clear() {
    this.display = '0';
    this.clearCalculation();
  }

  toggleSign() {
    if (this.display !== '0' && this.display !== 'Error') {
      this.display = String(Number(this.display) * -1);
    }
  }

  percentage() {
    if (this.display !== 'Error') {
      this.display = String(Number(this.display) / 100);
    }
  }

  private clearCalculation() {
    this.firstNumber = null;
    this.operator = null;
    this.waitingForSecondNumber = false;
  }
}
