import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { parse } from 'date-fns';
import { HttpClient } from '@angular/common/http';
import { Activity } from '../models/activity.model';
import { Link } from '../models/link.model';

@Injectable({
  providedIn: 'root'
})

export class DataService {

  constructor(private http: HttpClient) { }

  private activitiesSubject = new BehaviorSubject<Activity[]>([]);
  private linksSubject = new BehaviorSubject<Link[]>([]);

  activities$ = this.activitiesSubject.asObservable();
  links$ = this.linksSubject.asObservable();

  uploadActivitiesCsv(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    this.http.post<{ data: Activity[] }>('http://localhost:3000/api/upload-activities', formData).subscribe({
      next: (response) => {
        const parsedActivities = response.data.map(a => ({
            ...a,
            startDate: parse(a.startDate.toString(), 'dd/MM/yyyy', new Date()),
            endDate: parse(a.endDate.toString(), 'dd/MM/yyyy', new Date()),
        }));
        this.activitiesSubject.next(parsedActivities);
      },
      error: (err) => console.error('Failed to upload activities', err)
    });
  }

  uploadLinksCsv(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    this.http.post<{ data: Link[] }>('http://localhost:3000/api/upload-links', formData)
      .subscribe({
        next: (response) => {
          this.linksSubject.next(response.data);
        },
        error: (err) => console.error('Failed to upload links', err)
      });
  }
  
}
