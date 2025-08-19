import { Component } from '@angular/core';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {
  messages: string[] = [
    'Welcome to our 3.0 Learning Portal',
    'Click again to change!',
    'Learning is fun!',
    'Explore new courses!',
    'Keep clicking for surprises!'
  ];

  current:number=0;
  welcomeMessage : string = this.messages[this.current];

  changeText() {
    this.current= (this.current + 1) % this.messages.length;
    this.welcomeMessage = this.messages[this.current];
  }

  cardmassge:string="click me twice and see what happens";
  dubleClick(){
    this.cardmassge="you duoble clicked this card ";
  }

  Lorem:string="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos officia dolor neque dolorum cumque, natus, molestiae ullam alias, fugiat a ipsam incidunt? Voluptate, eligendi autem ipsum aliquam minus sequi repellendus!";
  changeLorem(){
    this.Lorem="Lorem is a word that is used to fill space in a document or a page";
  }

  newThings:string="Something cool will behere soon";
  onClick(){
    this.newThings="Now the Magic Begins"
  }
}


