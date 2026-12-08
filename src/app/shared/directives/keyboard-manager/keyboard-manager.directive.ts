import {
  ContentChildren,
  Directive,
  HostListener,
  QueryList,
} from '@angular/core';
import { KeyBoardManagedItemDirective } from './keyboard-managed-item.directive';

@Directive({
  selector: '[appKm]',
})
export class KeyBoardManagerDirective {
  @ContentChildren(KeyBoardManagedItemDirective)
  items: QueryList<KeyBoardManagedItemDirective> = null;

  @HostListener('keyup', ['$event'])
  manageKeys(event: KeyboardEvent): void {
    switch (event.key) {
      case 'ArrowUp':
        this.moveFocus(ArrowDirection.LEFT)?.focus();
        break;
      case 'ArrowDown':
        this.moveFocus(ArrowDirection.RIGHT)?.focus();
        break;
      case 'ArrowLeft':
        this.moveFocus(ArrowDirection.LEFT)?.focus();
        break;
      case 'ArrowRight':
        this.moveFocus(ArrowDirection.RIGHT)?.focus();
        break;
    }
  }

  moveFocus(direction: ArrowDirection): KeyBoardManagedItemDirective {
    const items = this.items ? this.items.toArray() : [];
    if (!items.length) {
      return null;
    }
    const currentSelectedIndex = items.findIndex((item) => item.isFocused());
    const targetElementFocus = items[currentSelectedIndex + direction];
    if (targetElementFocus) {
      return targetElementFocus;
    }

    return direction === ArrowDirection.LEFT
      ? items[items.length - 1]
      : items[0];
  }
}

enum ArrowDirection {
  LEFT = -1,
  RIGHT = 1,
}
