import {MatSelectTableInputRestrictionDirective} from './mat-select-table-input-restriction.directive';

describe('Integer column input', () => {
  const restriction = new MatSelectTableInputRestrictionDirective();

  beforeEach(() => {
    restriction.appInputRestriction = 'integer';
  });

  function keyPrevented(key: string): boolean {
    const event = new KeyboardEvent('keypress', {key, cancelable: true});
    restriction.onKeyPress(event);
    return event.defaultPrevented;
  }

  function pastePrevented(text: string): boolean {
    const clipboardData = new DataTransfer();
    clipboardData.setData('text/plain', text);
    const event = new ClipboardEvent('paste', {clipboardData, cancelable: true});
    restriction.onPaste(event);
    return event.defaultPrevented;
  }

  it('accepts digits, including zero, and blocks signs and non-digits', () => {
    expect(keyPrevented('0')).toBe(false);
    expect(keyPrevented('9')).toBe(false);
    expect(keyPrevented('-')).toBe(true);
    expect(keyPrevented('e')).toBe(true);
    expect(pastePrevented('009')).toBe(false);
    expect(pastePrevented('3.5')).toBe(true);
    expect(pastePrevented('1e3')).toBe(true);
  });

  it('leaves unrestricted input alone', () => {
    restriction.appInputRestriction = '';
    expect(keyPrevented('a')).toBe(false);
    expect(pastePrevented('hello')).toBe(false);
  });
});
