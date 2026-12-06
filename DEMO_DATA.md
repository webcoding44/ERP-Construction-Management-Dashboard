# BuildAxis demo data

BuildAxis uses deterministic, simulated construction records. The dashboard is a portfolio/demo experience; these records are not production data or real AI predictions.

## Architecture

- `src/lib/mock-data/types.ts` defines the typed entities and `DemoDataState`.
- `src/lib/mock-data/seed.ts` is the canonical dataset, anchored to May 20, 2026. Entity IDs and foreign keys connect projects, employees, contractors, suppliers, materials, budgets, activities, approvals, and other records.
- `src/lib/mock-data/calculations.ts` contains shared business calculations. `selectors.ts` joins entities and shapes data for existing screens.
- `src/lib/mock-data/service.ts` exposes asynchronous reads and mutations with a short simulated delay. It reads and saves snapshots under `buildaxis-demo-data-v1`.
- `src/lib/mock-data/provider.tsx` loads the snapshot after mount, safely persists browser changes, serializes mutations, and exposes loading, refresh, and error state.
- `src/lib/data.ts` retains compatibility exports for UI elements that still use seed-derived data.

The central seed starts with 24 active projects, 6 completed projects, 3 delayed active projects, 128 ongoing activities, 18 pending approvals, and 87% attendance. Budget utilization is calculated from budget-line spending and is approximately 68%; charts use the related budget-period and activity records.

## Adding demo records

Add records to the appropriate typed collection in `seed.ts`, using unique IDs and existing IDs for foreign keys. Keep derived project totals consistent with budget lines, and update budget periods when changing spending. Prefer shared calculations/selectors over embedding metric logic in a component. For interactive additions, add a validated async mutation to `service.ts` and expose it through `provider.tsx`.

## Replacing the mock service

Keep the asynchronous service interface and replace its seeded/localStorage reads and mutations with API calls. Then configure the provider to load and update server state, preserving its loading and error handling. The UI can continue using the same selectors and typed entities while the data source changes. No external API or credentials are required for the demo.

Demo data changes and settings preferences are stored only in the current browser (`buildaxis-demo-data-v1` and `buildaxis-demo-preferences-v1`). Clearing the demo-data key restores the initial seed on reload.
