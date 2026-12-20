import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../fixtures/pages';
import { users } from '../../fixtures/test-data';

/**
 * Basic accessibility smoke checks with axe-core.
 * We assert zero "serious" or "critical" violations (the levels that
 * actually block real users) rather than zero violations of any
 * severity, since some "minor"/"moderate" rules on a third-party demo
 * site (saucedemo.com) are outside our control to fix.
 */
function seriousOrCritical(violations: { impact?: string | null }[]) {
  return violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
}

test.describe('Accessibility (axe-core)', () => {
  test('login page has no serious/critical accessibility violations', async ({ page, loginPage }) => {
    await loginPage.goto();

    const results = await new AxeBuilder({ page }).analyze();
    const blocking = seriousOrCritical(results.violations);

    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
  });

  test('inventory page has no serious/critical accessibility violations', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();

    const results = await new AxeBuilder({ page }).analyze();
    const blocking = seriousOrCritical(results.violations);

    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
  });
});
