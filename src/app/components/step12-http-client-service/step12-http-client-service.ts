import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { JokeService } from '../../shared/services/joke.service';
import { Observable } from 'rxjs';
import { DadJoke } from '../../shared/interfaces/joke.interface';

@Component({
  imports: [CommonModule, MatButtonModule, MatCardModule],
  selector: 'app-step12-http-client-service',
  styleUrl: './step12-http-client-service.css',
  templateUrl: './step12-http-client-service.html',
})
export class Step12HttpClientService {
  jokeService = inject(JokeService);
  dadJoke?: string;
  chuckNorrisJoke?: string;

  dadJoke$!: Observable<DadJoke>
  dadJokeSignal = this.jokeService.dadJoke;

  refreshDadJoke() {
    // this.jokeService.getDadJoke().subscribe({
    //   next: (data) => {
    //     console.log("DAD1>>",this.dadJoke, data.joke);
    //     // without anything
    //     // this.dadJoke = data.joke;

    //     console.log("DAD1>>", this.dadJoke, data.joke);
    //   },
    //   error: (error) => {
    //     console.log(error)
    //   }
    // })

    // With observable
    this.dadJoke$ = this.jokeService.getDadJoke();
    this.dadJoke$.subscribe(data => {
      console.log(data)
    });

    // With signal
    this.jokeService.getDadJoke().subscribe({
      next: (data) => {
        this.dadJokeSignal.set(data.joke)
      }
    })
  }


  // withouth async - 1st excluded
  refreshChuckNorrisJoke() {
    this.jokeService.getChuckNorrisJoke()
      .subscribe((data) => {
        this.chuckNorrisJoke = data.value
        console.log("CHUCK>>", this.chuckNorrisJoke);
      })
  }

}