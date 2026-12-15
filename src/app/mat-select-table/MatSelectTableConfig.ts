/** Supported presentation options. Values and callbacks belong to the form control. */
export interface MatSelectTableConfig {
  placeholder?: string;
  ariaLabel?: string;
  ariaLabelledby?: string;
  panelClass?: string | string[] | Set<string> | {[name: string]: boolean};
  panelWidth?: number | string;
  disabled?: boolean;
  required?: boolean;
  disableOptionCentering?: boolean;
}

export interface MatSelectTableSearchConfig {
  placeholderLabel?: string;
  ariaLabel?: string;
  type?: 'text' | 'search';
  noEntriesFoundLabel?: string;
  searching?: boolean;
  disableInitialFocus?: boolean;
  preventHomeEndKeyPropagation?: boolean;
  disableScrollToActiveOnOptionsChanged?: boolean;
  clearIcon?: string;
}
