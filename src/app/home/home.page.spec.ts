import { describe, expect, it } from 'vitest';
import { HomePage } from './home.page';

describe('HomePage', () => {
  it('suma dos numeros', () => {
    const component = new HomePage();
    component.pressNumber('7');
    component.chooseOperator('+');
    component.pressNumber('3');
    component.calculate();
    expect(component.display).toBe('10');
  });

  it('muestra un error al dividir por cero', () => {
    const component = new HomePage();
    component.pressNumber('8');
    component.chooseOperator('/');
    component.pressNumber('0');
    component.calculate();
    expect(component.display).toBe('Error');
  });
});
