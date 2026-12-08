
import { test, expect } from '@playwright/test';

test.describe('Aparna FDE Portfolio', () => {

  // Navigate to the local portfolio before every test
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // TEST 1: Homepage
  test('should load the portfolio homepage', async ({ page }) => {

    await expect(page).toHaveTitle(
      /Aparna Singh.*FDE Portfolio/
    );

    await expect(
      page.locator('#root')
    ).toBeVisible();

  });

  // TEST 2: Main portfolio sections
  test('should display all main portfolio sections', async ({ page }) => {

    const sections = [
      '#skills',
      '#projects',
      '#experience',
      '#contact'
    ];

    for (const section of sections) {

      await expect(
        page.locator(section)
      ).toBeVisible();

    }

  });

  // TEST 3: Technical skills
  test('should display technical skills', async ({ page }) => {

    const skillsSection = page.locator('#skills');

    const skillHeadings = [
      'Programming',
      'AI Engineering',
      'Backend Engineering',
      'Test Automation',
      'DevOps & CI/CD',
      'Performance Engineering'
    ];

    for (const heading of skillHeadings) {

      await expect(
        skillsSection.getByRole('heading', {
          name: heading,
          exact: true
        })
      ).toBeVisible();

    }

  });

  // TEST 4: Project cards
  test('should display all three project cards', async ({ page }) => {

    const projectsSection = page.locator('#projects');

    const projectCards = projectsSection.locator(
      '.project-card'
    );

    // Exactly three projects
    await expect(projectCards).toHaveCount(3);

    const projectNames = [
      'SetuHaul Logistics',
      'FDE Customer Platform',
      'CareTech'
    ];

    for (const projectName of projectNames) {

      await expect(
        projectsSection.getByRole('heading', {
          name: projectName,
          exact: true
        })
      ).toBeVisible();

    }

  });

  // TEST 5: Contact links
  test('should have working contact links', async ({ page }) => {

    const contactSection = page.locator('#contact');

    const emailLink = contactSection.locator(
      'a[href="mailto:aparna.singh@outlook.in"]'
    );

    const githubLink = contactSection.locator(
      'a[href="https://github.com/aparna9608"]'
    );

    const linkedinLink = contactSection.locator(
      'a[href="https://www.linkedin.com/in/aparna-singh-915052122/"]'
    );

    await expect(emailLink).toBeVisible();

    await expect(githubLink).toBeVisible();

    await expect(linkedinLink).toBeVisible();

  });

  // TEST 6: Navigation links
  test('should display navigation links', async ({ page }) => {

    const navigationLinks = [
      'About',
      'Skills',
      'Projects',
      'Contact'
    ];

    for (const linkName of navigationLinks) {

      await expect(
        page.getByRole('link', {
          name: linkName,
          exact: true
        })
      ).toBeVisible();

    }

  });

});
