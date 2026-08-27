// A page is a route. This file is `/`; `pages/analysis/spend.tsx` would be
// `/analysis/spend`. The Vite plugin globs this directory, so there is no
// router to configure and no bootstrap code to write.
//
// Every widget names a metric from your dbt semantic layer. None of them
// contain SQL — that is the whole point.

import {
  Dashboard,
  FilterBar,
  Filter,
  DateRange,
  TimeGranularity,
  Chart,
  KpiTile,
  Grid,
  Header,
  Vertical,
  Metric,
  Dimension,
  MetricTime,
} from "@metric-layer/react";

export default function Home() {
  return (
    <Vertical>
      <Header>Overview</Header>

      <Dashboard>
        {/* Filters are ambient: every widget below applies these unless it
            opts out, so there is no prop plumbing. */}
        <FilterBar>
          <Filter dimension="channel__group_name" />
          <DateRange operator="Last" n={30} unit="days" includeToday={false} />
          <TimeGranularity grain="day" />
        </FilterBar>

        <Grid minColWidth={240} gap={3}>
          <KpiTile metric="gross_adds_incl_apps" />
          <KpiTile metric="cpa" />
          <KpiTile metric="gross_billings_incl_apps" />
          <KpiTile metric="spend" />
        </Grid>

        <Chart
          type="area"
          yAxis={Metric("gross_adds_incl_apps")}
          xAxis={MetricTime()}
          legend={Dimension("channel__name")}
          minHeight={220}
        />
      </Dashboard>
    </Vertical>
  );
}
