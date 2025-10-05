import { Component, Input } from '@angular/core';
import {DatePipe } from '@angular/common';
import { Activity } from '../../models/activity.model';

@Component({
  selector: 'app-activity-table',
  imports: [DatePipe],
  templateUrl: './activity-table.html',
  styleUrl: './activity-table.scss'
})
export class ActivityTable {

   @Input() activities: Activity[] = [];

   trackById(index: number, activity: Activity) : number {
    return activity.id;
  }

  getDuration(start: Date, end: Date): number {
    const msPerDay = 1000 * 60 * 60 * 24;
    return Math.round((+new Date(end) - +new Date(start)) / msPerDay);
  }

}
