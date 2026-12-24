/** Side projects have no section key, so the contract's own checks do not see them. */
import { expect } from "@playwright/test";
import { themeHash } from "../../../src/scene/contract";
import { content } from "../interchange/support";
import { expectShowing, test, THEMES, themeRoot } from "../selection/support";

for (const theme of THEMES) {
  test(`${theme}: every side project is described and links to its site`, async ({
    page,
  }) => {
    const { sideProjects } = await content;
    await page.goto(`/${themeHash(theme)}`);
    await expectShowing(page, theme);
    const root = themeRoot(page, theme);

    await expect(
      root.getByRole("heading", { level: 2, name: "Side projects" }),
    ).toBeVisible();
    for (const { name, blurb, url, points } of sideProjects) {
      const card = root.getByRole("article").filter({
        has: page.getByRole("heading", { name, exact: true }),
      });
      for (const text of [blurb, ...points]) {
        await expect(card.getByText(text, { exact: true })).toBeVisible();
      }
      await expect(
        card.getByRole("link", { name: new URL(url).host, exact: true }),
      ).toHaveAttribute("href", url);
    }
  });
}
