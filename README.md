# Iftekher Mahmud — Personal Portfolio

A modern, responsive personal portfolio website showcasing Iftekher Mahmud's professional experience, academic background, certifications, leadership achievements, and expertise in B2B SaaS Sales, Sales Operations, and Customer Success.

Built with React, TypeScript, Tailwind CSS, and Vite, following clean code practices, modular architecture, and responsive design principles.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features and Functionality](#features-and-functionality)
- [Technology Stack](#technology-stack)
- [Software Design Principles](#software-design-principles)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Available Scripts](#available-scripts)
- [Responsive Design](#responsive-design)
- [Asset Management](#asset-management)
- [Coding Conventions](#coding-conventions)
- [Testing](#testing)
- [Production Build](#production-build)
- [Deployment](#deployment)
- [Collaboration](#collaboration)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)
- [Privacy and Security](#privacy-and-security)
- [License](#license)
- [Contact](#contact)

---

## Project Overview

This portfolio provides a centralized digital platform to showcase professional accomplishments, qualifications, technical competencies, and leadership experience.

The application is designed to be maintainable, reusable, accessible, and responsive across different devices and screen sizes.

### Objectives

- Establish a professional online presence.
- Showcase measurable professional achievements.
- Present academic qualifications and certifications.
- Highlight leadership and extracurricular activities.
- Provide convenient access to professional documents.
- Enable direct communication through email and LinkedIn.
- Maintain a scalable and easy-to-understand codebase.

---

## Features and Functionality

### Navigation

- Responsive navigation bar.
- Mobile-friendly navigation menu.
- Smooth scrolling between sections.
- Keyboard-accessible navigation.
- Back-to-top functionality.

### Introduction

- Personal introduction.
- Professional designation.
- Location information.
- Career summary.
- Downloadable curriculum vitae.
- Professional achievement metrics.

### Interactive Gallery

- Dynamic image rendering.
- Previous and next navigation controls.
- Circular image navigation.
- Dynamic image captions.
- Responsive image presentation.
- Accessible image descriptions.

### Professional Experience

- Professional employment history.
- Expandable experience sections.
- Job responsibilities and accomplishments.
- Employment duration.
- Quantifiable business achievements.

### Education

- Academic qualifications.
- Educational institutions.
- Academic specialization.
- Professional software competencies.
- Language proficiency.

### Certifications and Credentials

- Category-based filtering.
- Professional certifications.
- Individual course certificates.
- Leadership certificates.
- PDF document access.
- Image-based certificate viewing.

### Contact

- Direct email communication.
- LinkedIn profile integration.
- Responsive contact section.

### Accessibility

- Semantic HTML.
- Accessible button labels.
- Keyboard navigation support.
- Visible focus indicators.
- Alternative text for images.
- Reduced-motion support.

---

## Technology Stack

| Technology   | Version  | Purpose                                   |
| ------------ | -------- | ----------------------------------------- |
| React        | 19.x     | Component-based user interface            |
| TypeScript   | 5.x      | Static type checking                      |
| Tailwind CSS | 4.x      | Utility-first styling                     |
| Vite         | 6.x      | Development server and build tooling      |
| Lucide React | 1.x      | SVG icons                                 |
| DM Sans      | Variable | Typography                                |
| Prettier     | 3.x      | Code formatting                           |
| Playwright   | Optional | Browser automation and regression testing |
| Git          | —        | Version control                           |
| GitHub       | —        | Repository hosting and collaboration      |

---

## Software Design Principles

The project follows established software engineering principles to improve maintainability, readability, and scalability.

| Principle       | Description                       | Implementation                                  |
| --------------- | --------------------------------- | ----------------------------------------------- |
| DRY             | Don't Repeat Yourself             | Reusable components and utility functions       |
| KISS            | Keep It Simple, Stupid            | Simple component logic and limited dependencies |
| SoC             | Separation of Concerns            | Separate presentation, data, and utility logic  |
| SRP             | Single Responsibility Principle   | Components with focused responsibilities        |
| YAGNI           | You Aren't Gonna Need It          | Avoid unnecessary features and abstractions     |
| Modularity      | Independent application units     | Component-based architecture                    |
| Reusability     | Reusable application resources    | Shared components, constants, and utilities     |
| Type Safety     | Prevent common programming errors | TypeScript interfaces and strict type checking  |
| Maintainability | Simplify future modifications     | Consistent naming and organized files           |

---

## Project Structure

The following structure is recommended for the modular version of the project.

```text
iftekher-mahmud-portfolio/
│
├── public/
│   ├── Iftekher-Mahmud.pdf
│   ├── stage.jpg
│   ├── crest.webp
│   ├── market.webp
│   ├── hult.webp
│   ├── google.pdf
│   ├── prompts.pdf
│   ├── supply.pdf
│   ├── sdg.pdf
│   └── ...
│
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Intro.tsx
│   │   ├── Gallery.tsx
│   │   ├── Experience.tsx
│   │   ├── Education.tsx
│   │   ├── Credentials.tsx
│   │   ├── Footer.tsx
│   │   └── index.ts
│   │
│   ├── constants/
│   │   ├── metrics.ts
│   │   ├── photos.ts
│   │   ├── roles.ts
│   │   ├── skills.ts
│   │   ├── credentials.ts
│   │   └── index.ts
│   │
│   ├── types/
│   │   ├── photo.ts
│   │   ├── experience.ts
│   │   ├── credential.ts
│   │   └── index.ts
│   │
│   ├── utils/
│   │   ├── asset.ts
│   │   └── index.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── style.css
│
├── .gitignore
├── check.py
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

The original project keeps shared data and asset utilities in `src/data.ts`. Individual sections can be extracted into the recommended structure as the application evolves.

### Directory Responsibilities

| Directory         | Responsibility                                 |
| ----------------- | ---------------------------------------------- |
| `public/`         | Static images, certificates, and PDF documents |
| `src/components/` | Reusable React components                      |
| `src/constants/`  | Static application data and configuration      |
| `src/types/`      | TypeScript interfaces and type definitions     |
| `src/utils/`      | Reusable utility functions                     |
| `src/App.tsx`     | Application composition                        |
| `src/main.tsx`    | Application entry point                        |
| `src/style.css`   | Global styling and design tokens               |
| `dist/`           | Generated production build                     |

---

## Prerequisites

Ensure the following software is installed before running the application.

- Node.js 22.12 or later
- npm
- Git
- A modern web browser
- Visual Studio Code or another code editor

### Verify Installation

```bash
node --version
```

```bash
npm --version
```

```bash
git --version
```

### Recommended VS Code Extensions

- ES7+ React/Redux/React-Native Snippets
- Tailwind CSS IntelliSense
- Prettier – Code formatter
- Error Lens
- GitLens
- Auto Rename Tag

---

## Installation

### Step 1 — Clone the Repository

Replace the repository URL with the actual GitHub repository URL.

```bash
git clone https://github.com/YOUR_USERNAME/iftekher-mahmud-portfolio.git
```

### Step 2 — Navigate to the Project Directory

```bash
cd iftekher-mahmud-portfolio
```

### Step 3 — Install Dependencies

For an existing project with a committed lockfile:

```bash
npm ci
```

Alternatively, when intentionally installing or updating dependencies:

```bash
npm install
```

### Step 4 — Start the Development Server

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

The default URL is usually:

```text
http://localhost:5173/
```

Open the displayed URL in your browser.

### Step 5 — Open the Project in VS Code

```bash
code .
```

The application is now ready for local development.

---

## Available Scripts

| Command           | Description                                             |
| ----------------- | ------------------------------------------------------- |
| `npm install`     | Install dependencies                                    |
| `npm ci`          | Install dependencies using the lockfile                 |
| `npm run dev`     | Start the development server                            |
| `npm run build`   | Run TypeScript checks and generate the production build |
| `npm run preview` | Preview the production build locally                    |
| `npm run format`  | Format source code using Prettier                       |
| `npm outdated`    | Check for outdated dependencies                         |
| `npm audit`       | Check dependencies for known vulnerabilities            |

---

## Responsive Design

The application follows a mobile-first responsive design approach using Tailwind CSS breakpoints.

### Supported Screen Sizes

| Device Category          | Screen Width     | Tailwind Prefix |
| ------------------------ | ---------------- | --------------- |
| Extra Small (XS)         | Below 640px      | Default         |
| Small (SM)               | 640px – 767px    | `sm:`           |
| Medium (MD)              | 768px – 1023px   | `md:`           |
| Large (LG)               | 1024px – 1279px  | `lg:`           |
| Extra Large (XL)         | 1280px – 1535px  | `xl:`           |
| Double Extra Large (2XL) | 1536px and above | `2xl:`          |

### Responsive Layout Example

```tsx
<section
  className="
    grid
    grid-cols-1
    sm:gap-6
    md:grid-cols-2
    lg:gap-12
    xl:gap-16
  "
>
  {/* Section content */}
</section>
```

### Responsive Design Considerations

- Flexible grid layouts.
- Responsive typography.
- Mobile-friendly navigation.
- Adaptive spacing and padding.
- Responsive image scaling.
- Prevention of horizontal overflow.
- Touch-friendly interactive elements.

---

## Asset Management

Static assets are stored inside the `public` directory.

### Asset Utility

The application uses Vite's `BASE_URL` to generate asset paths relative to the deployment directory.

```ts
export const asset = (file: string): string =>
  `${import.meta.env.BASE_URL}${file}`;
```

### Image Usage

```tsx
<img
  src={asset("stage.jpg")}
  alt="Iftekher presenting at Telenor Youth Forum"
/>
```

### PDF Usage

```tsx
<a href={asset("Iftekher-Mahmud.pdf")} download>
  Download CV
</a>
```

### Certificate Usage

```tsx
<a href={asset("google.pdf")} target="_blank" rel="noopener noreferrer">
  View Certificate
</a>
```

### Asset Naming Guidelines

- Use descriptive filenames.
- Prefer lowercase filenames where practical.
- Use hyphens instead of spaces.
- Avoid unnecessary special characters.
- Maintain consistent file extensions.
- Match filename capitalization exactly.
- Optimize images before deployment.
- Avoid duplicate assets.
- Update all references when renaming files.

Files imported from the `public` directory through `asset()` should exclude the `public/` prefix.

---

## Coding Conventions

### Component Naming

Use PascalCase for React components.

```tsx
Header.tsx;
Intro.tsx;
Gallery.tsx;
Experience.tsx;
Education.tsx;
Credentials.tsx;
```

### Variable and Function Naming

Use camelCase for variables and functions.

```ts
const currentIndex = 0;

const handleNextPhoto = () => {
  // Navigation logic
};
```

### TypeScript Interfaces

Define reusable interfaces for structured data.

```ts
export interface Photo {
  file: string;
  title: string;
  detail: string;
  alt: string;
}
```

### Data-Driven Rendering

Keep repeated content in typed data collections.

```ts
export const photos: Photo[] = [
  {
    file: "stage.jpg",
    title: "Telenor Youth Forum",
    detail: "Grand finalist · Bangladesh, 2018",
    alt: "Iftekher presenting his pitch",
  },
];
```

Render collections dynamically.

```tsx
{
  photos.map((photo) => (
    <img key={photo.file} src={asset(photo.file)} alt={photo.alt} />
  ));
}
```

### Barrel Files

Use barrel files to centralize module exports and simplify imports.

#### `src/components/index.ts`

```ts
export { Header } from "./Header";
export { Intro } from "./Intro";
export { Gallery } from "./Gallery";
export { Experience } from "./Experience";
export { Education } from "./Education";
export { Credentials } from "./Credentials";
export { Footer } from "./Footer";
```

#### Component Imports

```tsx
import {
  Header,
  Intro,
  Experience,
  Education,
  Credentials,
  Footer,
} from "./components";
```

These examples assume named component exports. For default exports, use the following syntax.

```ts
export { default as Header } from "./Header";
```

Prefer direct sibling imports within the same component directory to reduce circular dependency risks.

### General Development Guidelines

- Use functional React components.
- Prefer named exports for consistency.
- Avoid unnecessary component nesting.
- Keep components focused on a single responsibility.
- Avoid unnecessary state management.
- Use TypeScript instead of implicit or explicit `any`.
- Use reusable utility functions.
- Keep static data separate from presentation logic.
- Use meaningful variable and function names.
- Remove unused imports and variables.
- Avoid committing debugging statements.
- Follow consistent formatting conventions.

---

## Testing

The project supports manual testing, automated browser regression testing, and TypeScript validation.

### Manual Testing Checklist

#### Navigation

- [ ] Desktop navigation works correctly.
- [ ] Mobile navigation opens and closes.
- [ ] Navigation links scroll to the correct sections.
- [ ] Keyboard navigation works correctly.
- [ ] Back-to-top functionality works.

#### Gallery

- [ ] All images load successfully.
- [ ] Previous and next buttons work.
- [ ] Circular navigation works.
- [ ] Captions update correctly.
- [ ] Images display correctly on mobile devices.

#### Experience

- [ ] Experience sections expand correctly.
- [ ] Experience sections collapse correctly.
- [ ] Employment information is accurate.
- [ ] Content remains readable across screen sizes.

#### Credentials

- [ ] Category filtering works correctly.
- [ ] All PDF documents open successfully.
- [ ] All certificate images load successfully.
- [ ] Active filters are visually distinguishable.
- [ ] Each link opens the intended credential.

#### Contact

- [ ] Email link opens the default email client.
- [ ] LinkedIn link opens the correct profile.
- [ ] CV downloads successfully.

#### Responsive Design

- [ ] No unintended horizontal scrolling.
- [ ] No overlapping elements.
- [ ] Images maintain their intended proportions.
- [ ] Text remains readable.
- [ ] Buttons remain accessible on smaller screens.

### Automated Regression Testing

The project includes an optional Playwright regression test script named `check.py`.

#### Step 1 — Install Python Dependencies

```bash
python -m pip install playwright
```

#### Step 2 — Install Chromium

```bash
python -m playwright install chromium
```

#### Step 3 — Generate the Production Build

```bash
npm run build
```

#### Step 4 — Start the Preview Server

```bash
npm run preview -- --port 4173 --strictPort
```

#### Step 5 — Run the Test Script

Open another terminal in the project root directory.

```bash
python check.py
```

### Automated Test Coverage

The supplied regression script checks:

- Horizontal overflow.
- Mobile navigation.
- Gallery image loading.
- Gallery navigation.
- Credential document responses.
- CV URL response.
- Experience section interaction.

### Responsive Test Viewports

| Screen Width | Device Category |
| ------------ | --------------- |
| 320px        | Extra Small     |
| 390px        | Extra Small     |
| 640px        | Small           |
| 768px        | Medium          |
| 1024px       | Large           |
| 1440px       | Extra Large     |

### TypeScript Validation

Run TypeScript validation independently.

```bash
npx tsc --noEmit
```

Resolve TypeScript errors before submitting a pull request or generating a production build.

---

## Production Build

Generate an optimized production build.

```bash
npm run build
```

The build process performs the following operations:

- TypeScript validation.
- Application bundling.
- JavaScript minification.
- CSS optimization.
- Static asset processing.
- Production file generation.

The generated production files are stored inside the `dist` directory.

```text
dist/
├── assets/
├── index.html
├── Iftekher-Mahmud.pdf
├── stage.jpg
├── crest.webp
└── ...
```

### Preview Production Build

```bash
npm run preview
```

The default preview URL is usually:

```text
http://localhost:4173/
```

Always test the production build before deployment.

---

## Deployment

The application can be deployed to static hosting platforms.

### Supported Hosting Platforms

- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages
- Other static hosting providers

### Netlify Deployment

#### Method 1 — Manual Deployment

1. Generate the production build.

   ```bash
   npm run build
   ```

2. Sign in to Netlify.
3. Navigate to the appropriate project.
4. Open the deployment section.
5. Upload the generated `dist` directory.
6. Wait for deployment to complete.
7. Verify the production website.

#### Method 2 — Git-Based Deployment

1. Push the project to GitHub.
2. Connect the repository to Netlify.
3. Configure the build settings.
4. Deploy the application.

### Recommended Build Configuration

| Configuration     | Value           |
| ----------------- | --------------- |
| Framework         | Vite            |
| Build Command     | `npm run build` |
| Publish Directory | `dist`          |
| Node.js Version   | 22.12+          |
| Production Branch | `main`          |

### Deployment Checklist

- [ ] Production build completes successfully.
- [ ] TypeScript validation passes.
- [ ] All images load successfully.
- [ ] All PDF documents are accessible.
- [ ] CV download works correctly.
- [ ] Navigation works correctly.
- [ ] Contact information is accurate.
- [ ] No confidential documents are included.
- [ ] Browser console contains no application errors.
- [ ] Responsive layouts have been verified.
- [ ] Public content has been reviewed and approved.

---

## Collaboration

The project encourages structured collaboration using Git and GitHub.

### Recommended Branching Strategy

| Branch       | Purpose                                        |
| ------------ | ---------------------------------------------- |
| `main`       | Stable production-ready code                   |
| `develop`    | Integration of ongoing development, if adopted |
| `feature/*`  | New features                                   |
| `fix/*`      | Bug fixes                                      |
| `refactor/*` | Code improvements                              |
| `docs/*`     | Documentation updates                          |
| `test/*`     | Testing improvements                           |
| `hotfix/*`   | Urgent production fixes                        |

### Create a Feature Branch

```bash
git switch main
git pull origin main
git switch -c feature/interactive-gallery
```

### Check Modified Files

```bash
git status
```

### Review Changes

```bash
git diff
```

### Stage Changes

```bash
git add src/components/Gallery.tsx
```

### Commit Changes

```bash
git commit -m "feat: implement interactive gallery navigation"
```

### Push Changes

```bash
git push -u origin feature/interactive-gallery
```

### Create a Pull Request

1. Open the GitHub repository.
2. Navigate to Pull Requests.
3. Create a new pull request.
4. Select the appropriate source and target branches.
5. Provide a meaningful title and description.
6. Include relevant screenshots and test results.
7. Request a code review.
8. Address reviewer feedback.
9. Merge after approval and successful validation.

---

## Contributing

Contributions that improve functionality, accessibility, performance, maintainability, or documentation are welcome, subject to repository permissions.

### Contribution Guidelines

1. Review existing issues and pull requests.
2. Discuss significant architectural changes before implementation.
3. Create a separate branch for your changes.
4. Follow the existing coding conventions.
5. Keep changes focused and understandable.
6. Update relevant documentation.
7. Test the affected functionality.
8. Verify responsive behavior.
9. Submit a pull request.

### Commit Message Convention

The project recommends Conventional Commits.

```text
<type>(optional-scope): <description>
```

| Type       | Purpose                         |
| ---------- | ------------------------------- |
| `feat`     | Introduce a new feature         |
| `fix`      | Resolve a bug                   |
| `docs`     | Update documentation            |
| `style`    | Formatting changes              |
| `refactor` | Improve existing code structure |
| `perf`     | Improve application performance |
| `test`     | Add or update tests             |
| `chore`    | Maintenance tasks               |
| `build`    | Build configuration changes     |
| `ci`       | Continuous integration changes  |
| `revert`   | Revert previous changes         |

### Commit Message Examples

```bash
git commit -m "feat: add certification filtering"
```

```bash
git commit -m "fix: resolve incorrect asset import path"
```

```bash
git commit -m "refactor: extract reusable gallery component"
```

```bash
git commit -m "docs: update installation guidelines"
```

```bash
git commit -m "test: add responsive navigation checks"
```

### Pull Request Template

```markdown
## Description

Provide a summary of the changes.

## Related Issue

Closes #issue-number

## Type of Change

- [ ] New feature
- [ ] Bug fix
- [ ] Refactoring
- [ ] Documentation
- [ ] Performance improvement
- [ ] Testing

## Testing

Describe the testing performed.

## Screenshots

Include relevant desktop and mobile screenshots.

## Checklist

- [ ] Code follows project conventions.
- [ ] TypeScript validation passes.
- [ ] Production build succeeds.
- [ ] Responsive behavior has been verified.
- [ ] Existing functionality remains intact.
- [ ] Documentation has been updated where necessary.
- [ ] No sensitive information has been introduced.
```

### Code Review Checklist

- [ ] Code is readable and maintainable.
- [ ] Components have clearly defined responsibilities.
- [ ] Duplicate logic has been minimized.
- [ ] Appropriate TypeScript types are used.
- [ ] Imports and exports are correct.
- [ ] Accessibility requirements are considered.
- [ ] Responsive layouts are preserved.
- [ ] Changes are appropriately tested.
- [ ] No unnecessary dependencies are introduced.

---

## Troubleshooting

### Failed to Resolve Import

Example error:

```text
[plugin:vite:import-analysis] Failed to resolve import "./data"
```

Check the following:

- Verify that the imported file exists.
- Verify the relative import path.
- Check filename capitalization.
- Check for duplicate JSX and TSX files.
- Verify the exported module name.

Example:

```tsx
import { asset } from "../data";
```

### Named Export Error

If a component uses a named export:

```tsx
export const Gallery = () => {
  return <figure>Gallery</figure>;
};
```

Import it using:

```tsx
import { Gallery } from "./Gallery";
```

If a component uses a default export:

```tsx
export default Gallery;
```

Import it using:

```tsx
import Gallery from "./Gallery";
```

### Images or PDFs Are Not Loading

- Confirm the file exists inside `public`.
- Check the filename and extension.
- Verify capitalization.
- Check the configured Vite base URL.
- Inspect the browser Network tab.
- Verify the generated `dist` directory.

### Dependency Installation Issues

Reinstall dependencies using the committed lockfile.

```bash
npm ci
```

### Vite Cache Issues

Restart the development server with dependency optimization forced.

```bash
npm run dev -- --force
```

### Port Already in Use

Start the development server on another port.

```bash
npm run dev -- --port 5174
```

### Production Preview Shows Old Content

Regenerate the production build.

```bash
npm run build
npm run preview
```

### Automated Tests Cannot Connect

Ensure the preview server is running on port 4173.

```bash
npm run preview -- --port 4173 --strictPort
```

---

## Privacy and Security

The portfolio contains personal and professional information. Contributors should handle all documents responsibly.

### Privacy Guidelines

- Obtain approval before publishing personal documents.
- Verify professional achievements and employment information.
- Avoid exposing confidential employment records.
- Avoid publishing private reference contact information.
- Remove unnecessary personal identification information.
- Review certificates before making them publicly accessible.
- Clearly identify expired or historical credentials.
- Avoid committing API keys, passwords, or access tokens.

### Public Asset Policy

All files placed inside the `public` directory may become publicly accessible after deployment, even when they are not linked from the website.

Review the entire directory before publishing.

### Recommended `.gitignore`

```gitignore
# Dependencies
node_modules/

# Production build
dist/

# Environment variables
.env
.env.*
!.env.example

# Logs
*.log
npm-debug.log*

# Operating system files
.DS_Store
Thumbs.db

# IDE configuration
.idea/
.vscode/

# Testing artifacts
playwright-report/
test-results/
390.png
1440.png

# Python
__pycache__/
.venv/

# Private documents
private/
```

---

## Future Improvements

Potential enhancements for future development include:

- [ ] Dark and light theme support.
- [ ] Advanced certificate preview modal.
- [ ] Image lightbox functionality.
- [ ] Project and case study section.
- [ ] Searchable credential collection.
- [ ] Improved SEO metadata.
- [ ] Open Graph metadata.
- [ ] Automated accessibility testing.
- [ ] Component-level unit testing.
- [ ] ESLint integration.
- [ ] GitHub Actions CI/CD pipeline.
- [ ] Automated performance monitoring.
- [ ] Multilingual content support.

---

## License

This project contains personal portfolio content, photographs, professional certificates, and supporting documents.

All personal information, photographs, certificates, trademarks, and professional documents remain the property of their respective owners.

No open-source license has been specified for the source code. Obtain permission from the appropriate rights holder before redistribution or reuse.

---

## Contact

### Iftekher Mahmud

**B2B SaaS Sales | Sales Operations | Customer Success**

- **Location:** Dhaka, Bangladesh
- **Email:** [iftekhermahmud7@gmail.com](mailto:iftekhermahmud7@gmail.com)
- **LinkedIn:** [Iftekher Mahmud](https://www.linkedin.com/in/iftekher-maruf/)

---

## Acknowledgements

This project uses the following open-source technologies and resources.

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vite.dev/)
- [Lucide React](https://lucide.dev/)
- [Prettier](https://prettier.io/)
- [Playwright](https://playwright.dev/)
- [Fontsource](https://fontsource.org/)

---

**Developed with React, TypeScript, Tailwind CSS, and Vite.**

Designed with maintainability, accessibility, responsiveness, and clean software engineering practices in mind.
