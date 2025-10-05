import { Component, OnInit } from '@angular/core';
import { RosterService, RosterItem } from '../services/roster.service';

@Component({
  selector: 'app-roster',
  templateUrl: './roster.component.html',
  styleUrls: ['./roster.component.scss']
})
export class RosterComponent implements OnInit {
  roster: RosterItem[] = [];
  loading = false;
  error: string | null = null;

  constructor(private rosterService: RosterService) {}

  ngOnInit() {
    this.loadRoster();
  }

  loadRoster() {
    this.loading = true;
    this.error = null;
    this.rosterService.getRoster().subscribe({
      next: data => { this.roster = data; this.loading = false; },
      error: err => { this.error = 'Failed to load roster'; this.loading = false; }
    });
  }

  profileLink(item: RosterItem) {
    // adjust route if profile path is e.g. /profiles/:slug
    return ['/profile', item.slug];
  }
}
