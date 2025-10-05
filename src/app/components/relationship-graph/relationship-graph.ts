import { Component, Input, OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxEchartsModule } from 'ngx-echarts';
import { EChartsOption } from 'echarts';
import { Activity } from '../../models/activity.model';
import { Link } from '../../models/link.model';

@Component({
  selector: 'app-relationship-graph',
  imports: [FormsModule, NgxEchartsModule],
  templateUrl: './relationship-graph.html',
  styleUrl: './relationship-graph.scss'
})

export class RelationshipGraph implements OnChanges {

  @Input() activities: Activity[] = [];
  @Input() links: Link[] = [];

  filterId: number | null = null;
  chartOptions: EChartsOption = {};

  ngOnChanges(): void {
    this.updateChart();
  }

  onFilterChange(): void {
    this.updateChart();
  }

  private updateChart(): void {
    if (!this.activities.length || !this.links.length) return;

    const visibleIds = this.getVisibleTasks(this.filterId);
    const filteredActivities = this.activities.filter(a => visibleIds.has(a.id));
    const filteredLinks = this.links.filter(
      l => visibleIds.has(l.fromTaskId) && visibleIds.has(l.toTaskId)
    );

    const nodes = this.buildNodes(filteredActivities);
    const graphLinks = this.buildLinks(filteredLinks);

    this.chartOptions = this.createChartOptions(nodes, graphLinks);

  }

  private getVisibleTasks(startId: number | null): Set<number> {
    if (startId == null || isNaN(startId)) {
      return new Set(this.activities.map(a => a.id));
    }

    const visited = new Set<number>();
    const stack = [startId];

    while (stack.length) {
      const current = stack.pop()!;
      if (visited.has(current)) continue;

      visited.add(current);

      const children = this.links
        .filter(link => link.fromTaskId === current)
        .map(link => link.toTaskId);

      stack.push(...children);
    }

    return visited;
  }

  private buildNodes(activities: Activity[]) {
    return activities.map(activity => ({
      id: activity.id.toString(),
      name: `Task ${activity.id}`,
      symbolSize: 5,
    }));
  }

  private buildLinks(links: Link[]) {
    return links.map(link => ({
      source: link.fromTaskId.toString(),
      target: link.toTaskId.toString(),
      symbol: ['none', 'arrow'],
    }));
  }

  private createChartOptions(nodes: any[], graphLinks: any[]): EChartsOption {
    return {
      tooltip: {
        formatter: (params: any) =>
          params.data?.source
            ? `Link: ${params.data.source} → ${params.data.target}`
            : ``,
      },
      series: [
        {
          type: 'graph',
          layout: 'force',
          roam: true,

          label: {
            show: true,
            position: 'right',
            formatter: '{b}',
          },

          force: {
            repulsion: 150,
            edgeLength: [20, 100],
            layoutAnimation: false
          },

          data: nodes,
          links: graphLinks,

          emphasis: {
            focus: 'adjacency',
            label: {
              show: true,
            },
          },

          lineStyle: {
            width: 1,
            color: '#aaa',
          },
        },
      ],
    };
  }

}
