import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';


@Component({
  selector: 'app-day-one-back',
  imports: [PageContent],
  templateUrl: './dayOneBack.html',
  styleUrl: './dayOneBack.scss',
})
export class DayOneBack {

  contentText: string[] = [
    'Ab hier geht es leider zurück. Abfahrt 12:13 Uhr bei Xianbei, Ankuft ca. 19:15 Uhr in Shanghai'
  ]


}
