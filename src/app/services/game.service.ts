import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VideoGame } from '../models/video-game.interface';

@Injectable({
  providedIn: 'root'
})
export class VideoGameService {
  private apiUrl = 'https://localhost:55155/api/Games'; 

  constructor(private http: HttpClient) {}

  // Fetch all games
  getGames(): Observable<VideoGame[]> {
    return this.http.get<VideoGame[]>(this.apiUrl);
  }

  // Fetch a single game by ID
  getGameById(id: number): Observable<VideoGame> {
    return this.http.get<VideoGame>(`${this.apiUrl}/${id}`);
  }

  // Update a game
  updateGame(updatedGame: VideoGame): Observable<VideoGame> {
    return this.http.put<VideoGame>(`${this.apiUrl}/${updatedGame.id}`, updatedGame);
  }

  // Add a new game
  addGame(newGame: Omit<VideoGame, 'id'>): Observable<VideoGame> {
    return this.http.post<VideoGame>(this.apiUrl, newGame);
  }

  // Delete a game
  deleteGame(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}