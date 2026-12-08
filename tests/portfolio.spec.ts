
import { test, expect } from '@playwright/test';

test.describe('Aparna FDE Portfolio', () => {

  // Navigate to the local portfolio before every test
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // TEST 1: Homepage
  test('should load the portfolio homepage', async ({ page }) => {
    await expect(page).toHaveTitle(
  /Aparna Singh.*Forward Deployed Engineer Portfolio/
);

    await expect(page.locator('#root')).toBeVisible();
  });

  // TEST 2: Main portfolio sections
  test('should display all main portfolio sections', async ({ page }) => {
    const sections = [
      '#skills',
      '#projects',
      '#experience',
      '#contact',
      '#blog'
    ];

    for (const section of sections) {
      await expect(page.locator(section)).toBeVisible();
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
    const projectCards = projectsSection.locator('.project-card');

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
      'Experience',
      'Contact',
      'Blog'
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

  // TEST 7: Blog listing
  test('should display all blog articles', async ({ page }) => {
    const blogSection = page.locator('#blog');

    await expect(
      blogSection.getByRole('heading', {
        name: /Ideas, experiments and/
      })
    ).toBeVisible();

    await expect(
      blogSection.getByRole('heading', {
        name: 'From Automation Engineer to Forward Deployed Engineer'
      })
    ).toBeVisible();

    await expect(
      blogSection.getByRole('heading', {
        name: 'Building an AI Customer Investigation Platform'
      })
    ).toBeVisible();

    await expect(
      blogSection.getByRole('heading', {
        name: 'Understanding LangGraph Checkpointing'
      })
    ).toBeVisible();
  });

  // TEST 8: Open article and return to blog
  test('should open an article and navigate back to the blog', async ({ page }) => {
    await page.locator('#blog').getByRole('link', {
      name: /Read article/
    }).first().click();

    await expect(
      page.getByRole('heading', {
        name: 'From Automation Engineer to Forward Deployed Engineer'
      })
    ).toBeVisible();

    await expect(page).toHaveURL(
      /#blog\/automation-engineer-to-fde/
    );

    await page.getByRole('link', {
      name: /Back to all articles/
    }).first().click();

    await expect(
      page.getByRole('heading', {
        name: /Ideas, experiments and/
      })
    ).toBeVisible();
  });

  // TEST 9: Direct article URL
  test('should load an article using its direct URL', async ({ page }) => {
    await page.goto('/#blog/understanding-langgraph-checkpointing');

    await expect(
      page.getByRole('heading', {
        name: 'Understanding LangGraph Checkpointing'
      })
    ).toBeVisible();

    await expect(page).toHaveURL(
      /#blog\/understanding-langgraph-checkpointing/
    );
  });

  // TEST 10: Browser back and forward navigation
  test('should support browser back and forward navigation', async ({ page }) => {
    // Start at the Blog listing
    await page.goto('/#blog');

    await expect(
      page.getByRole('heading', {
        name: /Ideas, experiments and/
      })
    ).toBeVisible();

    // Open the third article
    await page.locator('#blog').getByRole('link', {
      name: /Read article/
    }).last().click();

    await expect(
      page.getByRole('heading', {
        name: 'Understanding LangGraph Checkpointing'
      })
    ).toBeVisible();

    // Browser Back
    await page.goBack();

    await expect(
      page.getByRole('heading', {
        name: /Ideas, experiments and/
      })
    ).toBeVisible();

    // Browser Forward
    await page.goForward();

    await expect(
      page.getByRole('heading', {
        name: 'Understanding LangGraph Checkpointing'
      })
    ).toBeVisible();
  });

});
