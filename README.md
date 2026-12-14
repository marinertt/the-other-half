# The Other Half

A static, synthetic hiring experiment built from [the technical specification](Other-Half-Tech-Spec.md). No accounts, backend, real applicants, or participant data.

## Run

Requires Node.js 22+.

```sh
npm install
npm run dev
```

```sh
npm run check
python3 scripts/reference.py
npm run build
```

Deploy `dist/` on any static host. Configure Vite's `base` for deployment under a subdirectory. The source specification is copied into the build by the build script.

## Implemented

- Versioned, validated scenarios with keyed FNV-1a / Mulberry32 random streams and deterministic tie order.
- 10,000 synthetic candidates; live, private, structured, random, and highest-work selection.
- Employer view with unknown rejected outcomes, recall bounds, and masked exports; explicit synthetic reveal, fixed-capacity misses and work regret.
- Review-only disclosure, criticism, visibility, documentation, and forced-category controls; separate workplace and noise controls.
- Worker-based simulation; 1,000 fixed-pool interview replays for a high scorer and two boundary candidates.
- Accessible tables, responsive layout, reduced motion support, versioned share URLs, and JSON downloads containing scenario, CSV, README, metrics, and provenance.

## Scope and remaining work

This is the first public-demo implementation, not completion of the research program. The original spec remains the source of requirements. A complete independent Python simulator, NumPy/Parquet/DuckDB sweeps, adaptive Monte Carlo comparisons, joint-pool replays, empirical studies, and predictive-model extensions are not implemented. No real source data was acquired and no parameters are presented as empirical estimates. Review outcomes have full synthetic coverage; late, censored, ineligible, and unscorable empirical outcomes require the later ingestion model. A LinkedIn article URL has not been supplied.

The browser mask teaches information limits; source code and the synthetic latent data are inspectable. It is not a security or privacy boundary. Recognition is raw appraisal ≥75; forced categories and peer-group ranks are separate displays. Context controls change work, while highest-work selection can reselect when the workplace changes. Exports represent the current view and criterion; the embedded metrics CSV contains aggregate results and a separate candidates CSV contains masked person records.

A checked-in shared-draw fixture is verified in TypeScript and independently checked in Python for rubric, selection, counts, bounds, regret, and masks. CI runs both checks and the build. Tests cover reproducibility, exact capacity, work/decision invariants, capacity bounds, missing-label masks, undefined rates, allocation, schema limits, replay limits, and score benchmarks. Verify browser layout and accessibility on the target devices before publication. Performance has not been certified on a documented reference laptop.
