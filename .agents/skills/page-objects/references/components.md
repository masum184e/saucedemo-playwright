# Components

A component is a class for a UI fragment that appears on more than one page: header, navigation, modal, toast, sidebar. Same shape as a page object (`get` locators, JSDoc on actions only), stored in `pages/components/<name>.component.ts`. The live instance is `pages/components/navigation.component.ts`.

```typescript
import { Locator, Page } from '@playwright/test';

export class NotificationComponent {
    constructor(private readonly page: Page) {}

    get toast(): Locator {
        return this.page.getByRole('status');
    }

    get closeButton(): Locator {
        return this.toast.getByRole('button', { name: 'Close' });
    }

    /**
     * Dismisses the visible toast.
     *
     * @returns {Promise<void>} Resolves when the toast is closed.
     */
    async dismiss(): Promise<void> {
        await this.closeButton.click();
    }
}
```

