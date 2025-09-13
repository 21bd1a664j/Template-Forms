import { Component } from '@angular/core';
import { Hero } from '../hero';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-hero-form',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './hero-form.component.html',
  styleUrl: './hero-form.component.css'
})
export class HeroFormComponent {
  powers=['Really Smart','Super Flexible','Super Hot','Weather Changer'];
  myHero=new Hero(18,'Dr.IQ',this.powers[0],'Chunk Overstreet');
  submitted=false;
  onSubmit(val:any){
    this.submitted=true;
  }
  newHero(){
    this.myHero=new Hero(42,'','');
  }
}
