import { Component, Input, OnChanges } from '@angular/core';
import { NgxEchartsModule } from 'ngx-echarts';
import { EChartsOption } from 'echarts';
import { Activity } from '../../models/activity.model';
import { DURATION_BUCKETS } from '../../models/duration.bucket';

@Component({
  selector: 'app-duration-histogram',
  imports: [NgxEchartsModule],
  templateUrl: './duration-histogram.html',
  styleUrl: './duration-histogram.scss'
})
export class DurationHistogram implements OnChanges {

  @Input() activities: Activity[] = [];

  chartOptions: EChartsOption = {};

  ngOnChanges() {

    if (!this.activities.length) return;

    const durationCounts: { [label : string]: number } = {};

    this.activities.forEach(activity => {
      const duration = this.getDuration(activity.startDate, activity.endDate);
      const bucket = this.categorizeDuration(duration);

      durationCounts[bucket] = (durationCounts[bucket] || 0) + 1;
    });

    const chartData = DURATION_BUCKETS.map(bucket => ({
      name: bucket.label,
      value: durationCounts[bucket.label] || 0
    }));

    this.chartOptions = this.createChartOptions(chartData);
  }
  createChartOptions(chartData: { name: string; value: number; }[]): EChartsOption {
    return {
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => `${params.name}: ${params.value} task(s)`
      },
      xAxis: {
        type: 'category',
        data:  DURATION_BUCKETS.map(bucket => bucket.label),
        name: 'Duration Range'
      },
      yAxis: {
        type: 'value',
        name: 'Number of Tasks'
      },
      series: [
        {
          type: 'bar',
          data: chartData,
          itemStyle: {
            color: '#5470C6'
          }
        }
      ]
    };
  }

  private getDuration(start: Date, end: Date): number {
    const msPerDay = 1000 * 60 * 60 * 24;
    return Math.round((+new Date(end) - +new Date(start)) / msPerDay);
  }

  private categorizeDuration(duration: number): string {
    for (const bucket of DURATION_BUCKETS) {
      const max = bucket.maxDays ?? Infinity;
      if (duration >= bucket.minDays && duration <= max) {
        return bucket.label;
      }
    }
    return 'Unknown'; // fallback

  }

}
