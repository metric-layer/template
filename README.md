# Metric Layer template

What `npx create-metric-layer` clones. A Metric Layer project is small on purpose: you author four things and everything else is a dependency.

> **Status: scaffold.** The file layout is here. The demo dbt project and its DuckDB seeds arrive in Phase 1, when they move out of the private lab repo, and the CLI that clones this is Phase 2. Until then, treat this as the shape rather than a runnable project.

## What you author

```
pages/**/*.tsx                    your dashboards — a file is a route
app.config.ts                     where the server is, default freshness
styles.css                        theme tokens
sources/<name>/connection.yaml    your warehouse and your dbt project
```

Only the last one takes real thought. The rest have sensible defaults and you can ignore them until you want to change something.

## Naming your dbt project

A source declares where its dbt project comes from, three ways. See [`sources/example.connection.yaml`](sources/example.connection.yaml) for all three commented out.

| Declared as | Use when | Needs |
| --- | --- | --- |
| `dbt_project_dir` | the project is checked out beside this one | a local checkout |
| `dbt_project: git:` | the project lives in its own repo — the common case | a dbt with your warehouse adapter, plus a token for a private repo |
| `dbt_project: artifacts:` | your dbt CI already publishes artifacts | nothing; no dbt runs at all |

The `artifacts` route is the shortest path to a chart, because the server only ever reads `semantic_manifest.json`, `manifest.json` and `catalog.json` — which your dbt CI already produces.

## A page is a file

```tsx
import { Dashboard, FilterBar, DateRange, Chart, KpiTile, Grid,
         Metric, Dimension, MetricTime } from "@metric-layer/react";

export default function Home() {
  return (
    <Dashboard>
      <FilterBar>
        <DateRange operator="Last" n={30} unit="days" includeToday={false} />
      </FilterBar>
      <Grid minColWidth={240}>
        <KpiTile metric="gross_adds_incl_apps" />
        <KpiTile metric="cpa" />
      </Grid>
      <Chart type="area" yAxis={Metric("gross_adds_incl_apps")}
             xAxis={MetricTime()} legend={Dimension("channel__name")} />
    </Dashboard>
  );
}
```

A widget names a metric and never contains SQL. The definition lives in your dbt project and only there, so two pages cannot disagree about what `cpa` means.

## Planned variants

`create-metric-layer` will offer these, and only ever offer what exists:

| Variant | Contents |
| --- | --- |
| `demo` | bundled DuckDB warehouse from seeds — a chart with no credentials and no warehouse |
| `minimal` | the four files, one empty source, nothing else |
| `ml` | adds a Python project that reads governed datasets through the server's `query()` |

## No dashboard, no problem

You do not need this template to use Metric Layer. The query server runs headless — `pip install metric-layer-server`, one `connection.yaml`, and you have a governed metric API with no Node in sight. That is the path for ML jobs, scripts and MCP.
