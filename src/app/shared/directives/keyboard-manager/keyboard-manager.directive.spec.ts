import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { KeyBoardManagerDirective } from './keyboard-manager.directive';
import { KeyBoardManagerModule } from './keyboard-manager.module';

@Component({
  template: `
    <div appKm>
      <button appKmItem>One</button>
      <button appKmItem>Two</button>
    </div>
    <div appKm id="empty"></div>
  `,
})
class TestHostComponent {}

describe('KeyBoardManagerDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestHostComponent],
      imports: [KeyBoardManagerModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  it('should wrap focus to last item on ArrowLeft from first item', () => {
    const divEl = fixture.debugElement.query(By.directive(KeyBoardManagerDirective));
    const buttons: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('button')
    );
    buttons[0].focus();
    divEl.nativeElement.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowLeft' }));
    expect(document.activeElement).toBe(buttons[1]);
  });

  it('should move focus to next item on ArrowRight', () => {
    const divEl = fixture.debugElement.query(By.directive(KeyBoardManagerDirective));
    const buttons: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('button')
    );
    buttons[0].focus();
    divEl.nativeElement.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowRight' }));
    expect(document.activeElement).toBe(buttons[1]);
  });

  it('should not throw when appKm has no managed items', () => {
    const emptyDiv = fixture.debugElement.query(By.css('#empty'));
    expect(() =>
      emptyDiv.nativeElement.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowLeft' }))
    ).not.toThrow();
  });
});
