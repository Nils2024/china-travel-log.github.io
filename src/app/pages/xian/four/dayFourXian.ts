import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';


@Component({
  selector: 'app-day-four-xian',
  imports: [PageContent],
  templateUrl: './dayFourXian.html',
  styleUrl: './dayFourXian.scss',
})
export class DayFourXian {

  contentText: string[] = [
    'Am letzten Tag in Xian ist nicht viel passiert. Ich habe bis 15 Uhr ausgeschlafen und bin dann in der Stadt noch ein wenig hin und hergelaufen.',
    'Um 20 Uhr bin ich dann mit dem Fahrrad noch auf der Mauer von Xian gefahren, war sehr entspannt.',
    'Danach ging es noch was essen, dann wieder zur Bar und dann schlafen'
  ]

  pic1 : Picture = {
    picHeader: 'Lustiges Auto',
    picSource: 'Xian/Tag4/auto.jpg',
    picDescription: 'In China gibt es viele solcher Autos, die "komisch" verziert wurden. Ganz lustig ab und zu.'
  }

  pic2: Picture = {
    picHeader: 'Kirche', 
    picSource: 'Xian/Tag4/kirche.jpg',
  }


}
