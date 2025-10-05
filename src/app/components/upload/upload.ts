import { Component, EventEmitter, Output } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.html',
})

export class Upload {

  constructor(private dataService: DataService) { }

  onFileUpload(event: Event, type: 'activities' | 'links') {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    if (type === 'activities') {
      this.dataService.uploadActivitiesCsv(file);
    } else {
      this.dataService.uploadLinksCsv(file);
    }
  }

}
