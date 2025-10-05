import { Component, Input, OnChanges } from '@angular/core';
import { NgxEchartsModule } from 'ngx-echarts';
import { EChartsOption } from 'echarts';
import { Activity } from '../../models/activity.model';

@Component({
  selector: 'app-timeline-chart',
  imports: [NgxEchartsModule],
  templateUrl: './timeline-chart.html',
  styleUrl: './timeline-chart.scss'
})
export class TimelineChart implements OnChanges {

  @Input() activities: Activity[] = [];

  chartOptions: EChartsOption = {};

  ngOnChanges() {
    if (!this.activities?.length) return;

    const seriesData = this.activities.map((activity, index) => ({
      name: `Task ${activity.id}`,
      value: [
        index,
        activity.startDate.getTime(),
        activity.endDate.getTime()
      ]
    }));

    this.chartOptions = {
      tooltip: {
        formatter: (params: any) => {
          const start = new Date(params.value[1]).toDateString();
          const end = new Date(params.value[2]).toDateString();
          return `${params.name}<br/>Start: ${start}<br/>End: ${end}`;
        }
      },
      dataZoom: [
        { type: 'slider', yAxisIndex: 0 },
        { type: 'inside', yAxisIndex: 0 }
      ],
      xAxis: {
        type: 'time',
        name: 'Date',
        axisLabel: {
          formatter: (val: number) => new Date(val).toLocaleDateString()
        }
      },
      yAxis: {
        type: 'category',
        data: this.activities.map(a => `Task ${a.id}`),
        inverse: true
      },
      series: [{
        type: 'custom',
        renderItem: (params, api) => {
          const categoryIndex = api.value(0);
          const start = api.coord([api.value(1), categoryIndex]);
          const end = api.coord([api.value(2), categoryIndex]);

          const minWidth = 5;
          const width = Math.max(end[0] - start[0], minWidth);

          const size = api.size!([0, 1]);
          const height = Array.isArray(size) ? size[1] * 0.6 : 10;

          return {
            type: 'rect',
            shape: {
              x: start[0],
              y: start[1] - height / 2,
              width,
              height
            },
            style: {
              fill: '#5470C6'
            }
          };
        },
        encode: {
          x: [1, 2],
          y: 0
        },
        data: seriesData
      }]
    };
  }

}
