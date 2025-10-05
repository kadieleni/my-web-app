import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Upload } from "../upload/upload";
import { Activity } from '../../models/activity.model';
import { Link } from '../../models/link.model';
import { ActivityTable } from "../activity-table/activity-table";
import { TimelineChart } from "../timeline-chart/timeline-chart";
import { RelationshipGraph } from "../relationship-graph/relationship-graph";
import { DurationHistogram } from "../duration-histogram/duration-histogram";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, Upload, ActivityTable, TimelineChart, RelationshipGraph, DurationHistogram],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent {

  activities: Activity[] = [];
  activitiesSortedByStartDate: Activity[] = [];
  activitiesSortedById: Activity[] = [];
  links: Link[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.activities$.subscribe((activities) => {
      this.activities = activities;
      this.activitiesSortedByStartDate = [...activities].sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
      this.activitiesSortedById = [...activities].sort((a, b) => a.id - b.id);
    });

    this.dataService.links$.subscribe((links) => {
      this.links = links;
    });
  }
}
