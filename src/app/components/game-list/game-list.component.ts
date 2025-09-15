import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { VideoGame } from '../../models/video-game.interface';
import { VideoGameService } from '../../services/game.service';

@Component({
  selector: 'app-browse',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-list.component.html',
  styleUrls: ['./game-list.component.css']
})
export class BrowseComponent implements OnInit {
  games: VideoGame[] = [];

  constructor(
    private videoGameService: VideoGameService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadGames();
  }

  loadGames(): void {
    this.videoGameService.getGames().subscribe(games => {
      this.games = games;
    });
    console.log(this.games);
  }

  editGame(id: number): void {
    this.router.navigate(['/edit', id]);
  }

  addNewGame(): void {
    this.router.navigate(['/edit', 'new']);
  }

  deleteGame(id: number): void {
    if (confirm('Are you sure you want to delete this game?')) {
      this.videoGameService.deleteGame(id).subscribe(() => {
        this.loadGames();
      });
    } else {
      this.loadGames();
    }
  }
}