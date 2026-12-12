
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
      '#architecture',
      '#experience',
      '#contact',
      '#blog',
      '#learning-journey',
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
      'Performance Engineering',
    ];

    for (const heading of skillHeadings) {
      await expect(
        skillsSection.getByRole('heading', {
          name: heading,
          exact: true,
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
      'CareTech',
    ];

    for (const projectName of projectNames) {
      await expect(
        projectsSection.getByRole('heading', {
          name: projectName,
          exact: true,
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
      'Architecture',
      'Experience',
      'Learning Journey',
      'Contact',
      'Blog',
    ];

    for (const linkName of navigationLinks) {
      await expect(
        page.getByRole('link', {
          name: linkName,
          exact: true,
        })
      ).toBeVisible();
    }
  });

  // TEST 7: Blog listing
  test('should display all blog articles', async ({ page }) => {
    const blogSection = page.locator('#blog');

    await expect(
      blogSection.getByRole('heading', {
        name: /Ideas, experiments and/,
      })
    ).toBeVisible();

    await expect(
      blogSection.getByRole('heading', {
        name: 'From Automation Engineer to Forward Deployed Engineer',
        exact: true,
      })
    ).toBeVisible();

    await expect(
      blogSection.getByRole('heading', {
        name: 'Building an AI Customer Investigation Platform',
        exact: true,
      })
    ).toBeVisible();

    await expect(
      blogSection.getByRole('heading', {
        name: 'Understanding LangGraph Checkpointing',
        exact: true,
      })
    ).toBeVisible();
  });

  // TEST 8: Open article and return to blog
  test('should open an article and navigate back to the blog', async ({ page }) => {
    await page.locator('#blog').getByRole('link', {
      name: /Read article/,
    }).first().click();

    await expect(
      page.getByRole('heading', {
        name: 'From Automation Engineer to Forward Deployed Engineer',
        exact: true,
      })
    ).toBeVisible();

    await expect(page).toHaveURL(
      /#blog\/automation-engineer-to-fde/
    );

    await page.getByRole('link', {
      name: /Back to all articles/,
    }).first().click();

    await expect(
      page.getByRole('heading', {
        name: /Ideas, experiments and/,
      })
    ).toBeVisible();
  });

  // TEST 9: Direct article URL
  test('should load an article using its direct URL', async ({ page }) => {
    await page.goto('/#blog/understanding-langgraph-checkpointing');

    await expect(
      page.getByRole('heading', {
        name: 'Understanding LangGraph Checkpointing',
        exact: true,
      })
    ).toBeVisible();

    await expect(page).toHaveURL(
      /#blog\/understanding-langgraph-checkpointing/
    );
  });

  // TEST 10: Browser back and forward navigation
  test('should support browser back and forward navigation', async ({ page }) => {
    await page.goto('/#blog');

    await expect(
      page.getByRole('heading', {
        name: /Ideas, experiments and/,
      })
    ).toBeVisible();

    await page.locator('#blog').getByRole('link', {
      name: /Read article/,
    }).last().click();

    await expect(
      page.getByRole('heading', {
        name: 'Understanding LangGraph Checkpointing',
        exact: true,
      })
    ).toBeVisible();

    await page.goBack();

    await expect(
      page.getByRole('heading', {
        name: /Ideas, experiments and/,
      })
    ).toBeVisible();

    await page.goForward();

    await expect(
      page.getByRole('heading', {
        name: 'Understanding LangGraph Checkpointing',
        exact: true,
      })
    ).toBeVisible();
  });

  // TEST 11: Invalid article URL
  test('should gracefully handle an invalid article slug', async ({ page }) => {
    await page.goto('/#blog/invalid-article');

    await expect(
      page.getByRole('heading', {
        name: /Ideas, experiments and/,
      })
    ).toBeVisible();

    await expect(
      page.locator('.article-reader')
    ).toHaveCount(0);
  });

  // TEST 12: Valid article URLs
  test('should provide valid article URLs', async ({ page }) => {
    await page.goto('/#blog');

    const blogSection = page.locator('#blog');

    await expect(
      blogSection.getByRole('heading', {
        name: /Ideas, experiments and/,
      })
    ).toBeVisible();

    const articleLinks = blogSection.locator(
      'a[href*="#blog/"]'
    );

    const count = await articleLinks.count();

    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const href = await articleLinks.nth(i).getAttribute('href');

      expect(href).toMatch(/^#blog\/[a-z0-9-]+$/);
    }
  });

  // TEST 13: Article content
  test('should display article sections and paragraphs', async ({ page }) => {
    await page.goto('/#blog/understanding-langgraph-checkpointing');

    const article = page.locator('.article-reader');

    await expect(article).toBeVisible();

    await expect(
      article.locator('.article-intro')
    ).not.toBeEmpty();

    await expect(
      article.locator('.article-content h2').first()
    ).toBeVisible();

    await expect(
      article.locator('.article-content p').first()
    ).not.toBeEmpty();
  });

  // TEST 14: Learning Journey timeline
  test('should display the FDE learning journey timeline', async ({ page }) => {
    const journey = page.locator('#learning-journey');

    await expect(journey).toBeVisible();

    await expect(
      journey.getByRole('heading', {
        name: /My engineering evolution/,
      })
    ).toBeVisible();

    const expectedMilestones = [
      'Virtusa',
      'Publicis Sapient',
      'IBM',
      'Barclays',
      'Continuous Learning & Building',
    ];

    for (const milestone of expectedMilestones) {
      await expect(
        journey.getByText(milestone, {
          exact: true,
        })
      ).toBeVisible();
    }
  });

  // TEST 15: Learning Journey navigation
  test('should navigate to the learning journey section', async ({ page }) => {
    await page.getByRole('link', {
      name: 'Learning Journey',
      exact: true,
    }).click();

    await expect(page).toHaveURL(/#learning-journey$/);

    await expect(
      page.locator('#learning-journey')
    ).toBeVisible();
  });

  // TEST 16: Open FDE Customer Platform case study
  test('should open the FDE Customer Platform case study', async ({ page }) => {
    const projectCard = page.locator('.project-card').filter({
      has: page.getByRole('heading', {
        name: 'FDE Customer Platform',
        exact: true,
      }),
    });

    await projectCard.getByRole('button', {
      name: /View Case Study/,
    }).click();

    await expect(
      page.getByRole('heading', {
        name: 'FDE Customer Platform',
        exact: true,
      })
    ).toBeVisible();

    await expect(
      page.getByRole('heading', {
        name: 'Business Problem',
        exact: true,
      })
    ).toBeVisible();

    await expect(
      page.getByRole('heading', {
        name: 'System Architecture',
        exact: true,
      })
    ).toBeVisible();

    await expect(
      page.getByRole('heading', {
        name: 'Solution Approach',
        exact: true,
      })
    ).toBeVisible();
  });

  // TEST 17: Return to project listing
  test('should return from a project case study to the project listing', async ({ page }) => {
    await page.locator('.project-card').first()
      .getByRole('button', {
        name: /View Case Study/,
      }).click();

    await page.getByRole('button', {
      name: /Back to projects/,
    }).click();

    await expect(
      page.locator('.project-card')
    ).toHaveCount(3);
  });

});
