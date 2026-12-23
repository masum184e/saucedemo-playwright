# Locator choice

## Correct form per tier

```typescript
// 1. getByRole: buttons, links, headings, navigation, checkboxes
page.getByRole('button', { name: 'Submit' });
page.getByRole('link', { name: 'Dashboard' });
page.getByRole('heading', { name: 'Welcome' });
page.getByRole('checkbox', { name: 'Remember me' });

// 2. getByLabel: form fields with a <label>
page.getByLabel('Email address *');

// 3. getByPlaceholder: inputs without a label
page.getByPlaceholder('Search...');

// 4. getByText: static text and messages, value from an enum
page.getByText(Messages.LOGIN_ERROR);

// 5. getByTestId: when nothing semantic identifies the element
page.getByTestId('nav-menu');
```

The scaffold reads test ids from `data-test` (`testIdAttribute` in `playwright.config.ts`).