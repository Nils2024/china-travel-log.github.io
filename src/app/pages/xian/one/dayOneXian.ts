import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';


@Component({
  selector: 'app-day-one-xian',
  imports: [PageContent],
  templateUrl: './dayOneXian.html',
  styleUrl: './dayOneXian.scss',
})
export class DayOneXian {

  header : string = "Xi'an"

  contentText: string[] = [
    'Der Xian Abschitt wird möglicherweise etwas knapper und weniger detailliert ausfallen, da ich das erst im Nachhinein auf der Zugfahrt zurück nach Shanghai schreibe.',
    'An diesem Tag ist nicht wirklich viel passiert, Abreise aus Peking, Anreise in Xian. Am Bahnhof habe ich mich kurz mit einem Typen unterhalten, der seine Oma in Xian besucht. Danach bin ich raus aus dem Bahnhof und habe mir ein Taxi gerufen. Im Hotel angekommen war ich sehr froh, dass das Hotel wieder ein bisschen luxoriöser ist. Empfangen wurde ich mit einem kleinen Becher Saft, dann wurde mir die Zimmerkarte gegeben und dann war ich rund 19 Uhr im Hotelzimmer.',
    'Das Zimmer ist sehr sehr schön, viel Platz, 2 Doppelbetten, große Toilette und Dusche. Fpr 4 Nächte ca. 280€, ist etwas teurer aber dafür kann man sich dort gut erholen.',
    'Am Abend ging es dann noch kurz ins muslimische Viertel, dort gibt es viel Essen und Trinken, aber auch wieder nur kleine Stände. Ganz schön, zwischendurch gab es dann auch mal ein kleines Restaurant, wo man Essen kann.',
    'Danach ging es dann auch ins Hotel, da ich am nächsten Morgen um 8:15 Uhr zur Terrakotta-Armee fahren werde.',
  ]

  pic : Picture = {
    picHeader: 'Hotel Peking',
    picSource: 'Xian/Tag1/altHotel.jpg'
  }

}
