import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VideoGame } from '../../models/video-game.interface';
import { VideoGameService } from '../../services/game.service';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './game-edit.component.html',
  styleUrls: ['./game-edit.component.css'],
})
export class EditComponent implements OnInit {
  game: VideoGame = {
    id: 0,
    title: '',
    genre: '',
    platform: '',
    releaseDate: new Date(),
    rating: 0,
  };
  
  isNewGame = false;
  gameId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private videoGameService: VideoGameService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    
    if (idParam === 'new') {
      this.isNewGame = true;
    } else if (idParam) {
      this.gameId = parseInt(idParam, 10);
      this.videoGameService.getGameById(this.gameId).subscribe(
        (existingGame) => {
          if (existingGame) {
            this.game = { ...existingGame };
            // Format the releaseDate to YYYY-MM-DD
            const formattedDate = this.formatDate(this.game.releaseDate.toISOString());
            this.game.releaseDate = new Date(formattedDate);
          } else {
            this.router.navigate(['/']);
          }
        },
        (error) => {
          console.error('Error fetching game:', error);
          this.router.navigate(['/']);
        }
      );
    }
  }

  onSubmit(): void {
    if (this.isNewGame) {
      this.videoGameService.addGame({
        ...this.game,
        releaseDate: new Date(this.game.releaseDate) // Ensure it's a Date object
      }).subscribe();
    } else if (this.gameId) {
      this.game.id = this.gameId;
      this.videoGameService.updateGame({
        ...this.game,
        releaseDate: new Date(this.game.releaseDate) // Ensure it's a Date object
      }).subscribe();
    }
    this.videoGameService.getGames().subscribe();
    this.router.navigate(['/']);
  }

  goBack(): void {
    this.videoGameService.getGames().subscribe();
    this.router.navigate(['/']);
  }

  // Utility function to format the date
  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}