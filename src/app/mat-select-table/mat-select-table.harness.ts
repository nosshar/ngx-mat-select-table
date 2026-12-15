import {ComponentHarness, TestElement} from '@angular/cdk/testing';

/** The panel lives in the document's overlay container, outside the trigger's host. */
export class MatSelectTableHarness extends ComponentHarness {
  static hostSelector = 'ngx-mat-select-table';

  private readonly trigger = this.locatorFor('button.nmst-trigger');

  async isOpen(): Promise<boolean> {
    const trigger = await this.trigger();
    return (await trigger.getAttribute('aria-expanded')) === 'true';
  }

  async triggerText(): Promise<string> {
    return (await this.trigger()).text();
  }

  async open(): Promise<void> {
    if (!await this.isOpen()) {
      await (await this.trigger()).click();
    }
  }

  async close(): Promise<void> {
    await (await this.inPanel('.nmst-close')).click();
  }

  async toggleSearch(): Promise<void> {
    await (await this.inPanel('.nmst-toggle-search')).click();
  }

  async clearSearch(): Promise<void> {
    await (await this.inPanel('.nmst-clear-search')).click();
  }

  async sortBy(column: string): Promise<void> {
    await (await this.inPanel(`[mat-sort-header][data-column="${column}"]`)).click();
  }

  async selectRow(index: number): Promise<void> {
    const rows = await this.rows();
    await rows[index].click();
  }

  async rowIds(selectedOnly = false): Promise<string[]> {
    const rows = await this.rows(selectedOnly ? '[aria-selected="true"]' : '');
    return Promise.all(rows.map(async row => {
      const id = await row.getAttribute('data-id');
      if (id === null) {
        throw new Error('Missing row identifier');
      }
      return id;
    }));
  }

  private async panelSelector(): Promise<string> {
    const id = await (await this.trigger()).getAttribute('aria-controls');
    if (!id) {
      throw new Error('Expected the trigger to reference an open panel');
    }
    return `.nmst-panel[role="dialog"][id="${id}"]`;
  }

  private async inPanel(selector: string): Promise<TestElement> {
    return this.documentRootLocatorFactory().locatorFor(`${await this.panelSelector()} ${selector}`)();
  }

  private async rows(suffix = ''): Promise<TestElement[]> {
    return this.documentRootLocatorFactory().locatorForAll(`${await this.panelSelector()} tr.nmst-row${suffix}`)();
  }
}
