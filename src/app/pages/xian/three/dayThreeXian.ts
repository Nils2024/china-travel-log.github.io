import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';
import { CardContent } from "../../card-content/card-content";


@Component({
  selector: 'app-day-three-xian',
  imports: [PageContent, CardContent],
  templateUrl: './dayThreeXian.html',
  styleUrl: './dayThreeXian.scss',
})
export class DayThreeXian {

  contentBerg: string[] = [
    'Am 3. Tag ging es dann nach "Hua Shan" auf den Berg. Ursprünglich wollte ich um 10 Uhr mit dem Zug losfahren, aber der gestrige Abend ist ein wenig ausgeatet. Ich bin daher um kurz vor 12 aufgestanden, hab geduscht und 13:30 Uhr ging es dann zum Bahnhof Xianbei. Dort angekommen noch schnell ein Ticket gekauft und dann los nach Hua Shan.',
    'Nach 30 Minuten Zugfahren ist man in Hua Shan. Dort wurde ich direkt von jemanden angesprochen, hab gemeint ich will dahin, er meinte ok komm mit. Er hat mir dann bei allem geholfen, also Ticket, wo hin, wie komme ich hoch etc.',
    'Dort bin ich dann ca. 14:30 Uhr angekommen, dann ging es noch ca. 40 min mit dem Bus weiter nach oben. Danach musste man 10 min zu Fuß nach oben zum Lift laufen, mit dem man dann nochmal 20 min nach oben gefahren ist. Die Aussicht war bereits dort der Wahnsinn. Auf dem Berg bin ich dann schließlich um 15:50 angekommen.',
    'Von dort aus bin ich ein wenig herumgelaufen, es gab eine Route, bei der man auf 3 von 4 Aussichtspunkte gehen konnte, diese habe ich dann auch genommen. Ab und zu ist man dann kurz noch hier oder da hin gelaufen, aber das hat alles in allem gut mit der Zeit gepasst.',
    'Mein Fahrer meinte: Für diese Route braucht man ca. 4 Stunden. Da der Lift um 19 Uhr schließt, wäre das also nicht möglich gewesen, laut ihm. Ich hatte aber nicht die Mittagssonne, und auf dem Berg waren es angenehme 22 Grad, mit Wind (in Xian waren es ca. 32 Grad). Dadurch war es nicht allzu anstregend oder heiß, obwohl mein Hemd am Ende des Weges komplett nass war. Ich kann aber nur empfehlen, etwas später zu gehen, da man eben die Sonne gut umgehen kann, außer man will wirklich alles sehen',
    'Die Atmosphäre oben auf dem Berg war aber geisteskrank, frische Luft, wunderschöne Berge, wie man sie aus China kennt, ab und zu eine kleine Hütte. Außerdem ist man so hoch, das man ab und zu eine Wolke an sich vorbeiziehen sieht, unbeschreiblich',
    'Wenn man in Xian ist, muss man das auf jeden Fall gemacht haben, das ist ein unbeschreibliches Abenteuer!'
  ]

  picBerg : Picture = {
    picHeader: 'Weg relativ am Anfang',
    picSource: 'Xian/Tag3/5.jpg', 
  }

  bergArray : Picture[] = [
    {
      picHeader: '',
      picSource: 'Xian/Tag3/1.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/2.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/3.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/4.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/6.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/7.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/8.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/9.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/10.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/11.jpg', 
    },
    {
      picHeader: '',
      picSource: 'Xian/Tag3/12.jpg', 
    },
    {
      picHeader: 'Glocken- & Trommelturm',
      picSource: 'Xian/Tag3/GloTro.jpg', 
    },
    {
      picHeader: 'Gondel nach oben',
      picSource: 'Xian/Tag3/Gondel.jpg', 
    },
    {
      picHeader: 'Karte',
      picSource: 'Xian/Tag3/Map.jpg', 
    },
  ]



}
