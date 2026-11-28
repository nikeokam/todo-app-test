import { expect, Locator, Page } from '@playwright/test'
import { BaseAtom } from './BaseAtom'

export class ToDoItem extends BaseAtom{

    constructor(container: Page | Locator, dataTestId: string /* "test-123" */) {
        super(container, dataTestId)
    }

    async checkCount(count: number): Promise<void> {
        await expect (this.atomLoc).toHaveCount(count)
    }

    async checkToDoItemText(texts: string| string[]): Promise<void> {
        await expect(this.atomLoc).toHaveText(texts);
    }

    async hoverOnItem(): Promise<void> {
        await this.atomLoc.hover();
    }

}
