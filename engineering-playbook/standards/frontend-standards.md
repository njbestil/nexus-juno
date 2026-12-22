# Standard — Frontend Architecture and Styling

## Scope and design review

Use these conventions for new frontend work. Inspect the product's instructions, architecture, dependencies and tooling before applying them. Existing products with conflicting conventions need an agreed migration approach; do not silently restructure them or replace their styling stack.

Before implementing structural or architectural changes, propose the folder structure, styling strategy, boundaries and migration/verification approach for user review and alignment. Existing explicit approval applies to the agreed scope; routine changes within that architecture do not require repeated approval.

## Feature and component ownership

Organize primarily by business feature and reusable component, rather than application-wide technical layers. Features own their pages, components, data access and business behavior. Keep concerns distinct within those boundaries.

Example for a React/TypeScript product:

```text
src/
├── app/
│   ├── App.tsx
│   ├── providers.tsx
│   └── router.tsx
├── features/
│   ├── orders/
│   │   ├── components/
│   │   │   ├── OrderCard.tsx
│   │   │   └── OrderCard.test.tsx
│   │   ├── pages/
│   │   │   └── OrdersPage.tsx
│   │   ├── api.ts
│   │   ├── hooks.ts
│   │   └── types.ts
│   └── customers/
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── TextField.tsx
│   │   └── Dialog.tsx
│   └── layout/
│       ├── AppShell.tsx
│       └── PageHeader.tsx
├── lib/
│   └── api-client.ts
└── styles/
    ├── index.css
    ├── theme.css
    ├── base.css
    └── components.css
```

- Treat this tree as an example, not required scaffolding. Create files and subfolders only when needed; follow framework-specific routing constraints.
- Keep feature-specific code inside its feature until there is demonstrated reuse or meaningful complexity justifying extraction.
- Features may consume shared components and infrastructure. Shared components must not import individual features.
- Cross-feature dependencies must use intentional public interfaces rather than reaching into another feature's internals. Avoid circular dependencies and unnecessary barrel files.
- Use `app/` for application assembly, routing and providers; use `lib/` for genuinely shared infrastructure, not as a miscellaneous dumping ground.
- Keep tests and component-specific resources beside their owners. Follow product naming conventions; React component files use PascalCase when establishing a new convention.

## Tailwind styling strategy

Use Tailwind CSS for styling, with a small shared styling vocabulary that reduces redundancy and keeps components readable.

| Level | Responsibility |
| --- | --- |
| Theme tokens | Shared colors, spacing, typography, radii and other visual decisions |
| Global base styles | Application-wide defaults, including body and focus appearance |
| Reusable component classes | Repeated visual patterns such as buttons, fields and surfaces |
| Custom utilities | Small recurring styling behaviors that existing utilities do not express clearly |
| Local Tailwind utilities | Context-specific layout, alignment, spacing and responsive adjustments |

- Prefer theme tokens over scattered literal values. Keep global defaults narrow so they do not unexpectedly override component states.
- Extract repeated visual patterns into reusable component classes, using Tailwind layers and `@apply` where appropriate. Keep one-off layout utilities local.
- Use shared UI components to centralize recurring markup, behavior and accessibility. CSS classes reuse appearance; components reuse markup and behavior.
- Avoid long repeated utility chains, nested styling conditions and a large collection of single-use component classes. Extract patterns when reuse or complexity warrants it.
- Keep component variants explicit and predictable, including focus, disabled, loading and validation states. Preserve semantic HTML, keyboard access and accessible names.
- Check the installed Tailwind version before choosing theme, import, layer or custom utility syntax. Keep configuration and CSS integration compatible with the product's build tooling.

## Conditional classes with clsx

Use `clsx` as the standard dependency for composing conditional class names in JavaScript/TypeScript frontends. Add it to the owning product workspace when implementation requires it, following the product's package manager and dependency policy.

- Use plain strings for static class names.
- Use `clsx` for classes depending on props or state, or when composing an optional `className` with shared classes.
- Prefer readable boolean conditions or object entries over nested ternaries, string concatenation or template strings with conditional fragments.
- `clsx` combines class names; it does not resolve conflicting Tailwind utilities. Keep variants mutually exclusive and define an explicit override policy where needed. Do not assume the last class in the string wins or add a merging dependency without justification.

Example inside a shared button component:

```tsx
import clsx from "clsx";

const buttonClassName = clsx(
  "btn",
  variant === "primary" && "btn-primary",
  variant === "secondary" && "btn-secondary",
  { "is-loading": isLoading },
  className,
);
```

## Verification

Run the product's applicable formatter, linter, type checker, tests and build for implementation changes. Verify affected responsive layouts, keyboard/focus behavior and loading, error, empty and disabled states as applicable. Record actual results under the shared testing standard.
