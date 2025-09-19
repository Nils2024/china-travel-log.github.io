import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';
import { CardContent } from "../../card-content/card-content";


@Component({
  selector: 'app-day-two-xian',
  imports: [PageContent, CardContent],
  templateUrl: './dayTwoXian.html',
  styleUrl: './dayTwoXian.scss',
})
export class DayTwoXian {

  contentTerra: string[] = [
    'Am 2. Tag ging es zur Terrakotta-Armee. Abgeholt wurde ich um 8:15 Uhr, und dann ging es mit 3 weiteren los.',
    'Vorher haben wir noch einen kleinen Zwischenstopp in einem Laden gemacht, in dem viele Sachen, wie Terrakotta Männchen in klein, gemacht werden. Dort werden Sie nach original Anleitung gemacht. Die habe ich jetzt aber vergessen, wurde mir aber bei der Tour gesagt.',
    'Danach ging es dann zur Terrakotta-Armee. Es gibt insgesamt 3 Hallen. In der ersten Halle gibt es das bekannte Bild, mit der ewig langen Armee. Hier könnte man viel über die Armee schreiben, aber ums kurz zu halten: Die Armee war diejenige, die China als Land geeint hat. Die Terrakotta-Armee wurde nach der Einigung als Ehre für die gefallenen Soldaten gebaut.',
    'Auf jeden Fall sehr interessant alles was einem dort erzählt wurde, Halle 2 und 3 sind auch sehr interessant, wobei Halle 3 (oder 2) noch fast gar nicht ausgegraben wurde.',
    'Danach ging es noch mit der Gruppe Essen und danach zurück ins Hotel, angekommen bin ich dann so ca. 16 Uhr.',
    'Kleiner Funfact zur Terrakotta-Armee: 2006 oder 2007 hat sich ein deutscher Student, der die Jahre davor auch in China und der Terrakotta-Armee war, passend angezogen und sich neben die Figuren gestellt. Er ist dann aufgeflogen, weil ein Besucher bemerkt hatte, dass eine Figur blinzelt. Der Student wollte vehement nicht weg, bis er weggetragen wurde. Laut meinem Guide wurde ihm die Einreise nach China für 10 Jahre verboten. Mehr ist ihm aber nicht passiert, weil ihm die chinesiche Geschichte fasziniert hat. 2017 kam er wieder, ohne Zwischenfall',
  ]

  contentAbend : string[] = [
    'Am Abend ging es dann noch kurz auf die Stadtmauer von Xian, welche sehr gut erhalten ist und nur sehr wenig restaueriert wurde. War sehr schön, aber ich war erst ca. 40 min vorm Schließen dort, weshalb ich nur kurz hoch gegangen und bisschen gelaufen bin.',
    'Danach ging es dann noch weiter zur großen Wildganspagode. Auf dem Weg bin ich an einem kleinen Laden vorbeigegangen, der Salat, oder was das war, hat unglaublich lecker geschmeckt. Auf dem Weg ist man auch an 1 2 Statuen vorbeigelaufen, der Weg war generell sehr schön. Dort angekommen habe ich dann meinen nächsten Tag geplant.',
    'Am Abend ging es noch in eine Bar, wo ich chinesisches Bier ausprobiert habe, sehr nette Leute dort. Mich hat auch einer an einem anderen Tisch angesprochen, mit ihm und seinem Bruder habe ich dann den Abend getrunken.',
    'Chinesische Bier ist auf jeden Fall sehr interessant, mein Highlight war Jasmin-Tee-Bier',
  ]

  picTerra : Picture = {
    picHeader: 'Terrakotta Armee',
    picSource: 'Xian/Tag2/1Terra1.jpg',
  }

  picAbend : Picture = {
    picHeader: 'Eingang Mauer',
    picSource: 'Xian/Tag2/2XianMaEingang.jpg',
  }

  terraArray : Picture[] = [
    {
      picHeader: 'Bogenschütze',
      picSource: 'Xian/Tag2/1BogenS.jpg',
    },
    {
      picHeader: 'Bogenschütze',
      picSource: 'Xian/Tag2/1BogenS2.jpg',
    },
    {
      picHeader: 'Armee',
      picSource: 'Xian/Tag2/1Terra2.jpg',
    },
    {
      picHeader: 'Armee',
      picSource: 'Xian/Tag2/1Terra3.jpg',
    },
    {
      picHeader: 'Halle',
      picSource: 'Xian/Tag2/1terraHalle.jpg',
    },
  ]

  abendArray : Picture[] = [
    {
      picHeader: 'Bier',
      picSource: 'Xian/Tag2/2Bier.jpg',
    },
    {
      picHeader: 'Bier',
      picSource: 'Xian/Tag2/2Bier2.jpg',
    },
    {
      picHeader: 'Mauer',
      picSource: 'Xian/Tag2/2Mauer.jpg',
    },
    {
      picHeader: 'Aussicht von Mauer',
      picSource: 'Xian/Tag2/2MauerAus.jpg',
    },
    {
      picHeader: 'Aussicht von Mauer',
      picSource: 'Xian/Tag2/2MauerAus2.jpg',
    },
    {
      picHeader: 'große Wildganspagode',
      picSource: 'Xian/Tag2/2Pagode.jpg',
    },
    {
      picHeader: 'kleine Statue',
      picSource: 'Xian/Tag2/2Statue.jpg',
    },
    {
      picHeader: 'Weg zu Pagode',
      picSource: 'Xian/Tag2/2WegPagode.jpg',
    },
    {
      picHeader: 'Gebäude auf Mauer',
      picSource: 'Xian/Tag2/2XianMaGeb.jpg',
    },
    {
      picHeader: 'Salat war der Hammer',
      picSource: 'Xian/Tag2/2Essen.jpg',
      picDescription: 'Falls jemand weiß wie der Salat heißt kann er mir gerne Bescheid geben, hab den nicht mehr gefunden, ich hab den auch nur anhand vom Aussehen bestellt'
    },
  ]

}
