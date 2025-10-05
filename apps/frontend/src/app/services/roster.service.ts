import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RosterItem {
  username: string;
  slug: string;
  articlesCount: number;
  favoritesReceived: number;
  firstArticleAt: string | null;
}

@Injectable({ providedIn: 'root' })
export class RosterService {
  // Use environment API base if available
  private base = '/api/roster'; // if proxy configured
  // If no proxy, use: private base = 'http://localhost:3000/roster';

  constructor(private http: HttpClient) {}

  getRoster(): Observable<RosterItem[]> {
    return this.http.get<RosterItem[]>(this.base);
  }
}
