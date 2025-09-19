import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';
import { CardContent } from "../../card-content/card-content";


@Component({
  selector: 'app-day-five-shanghai',
  imports: [PageContent, CardContent],
  templateUrl: './dayFiveShanghai.html',
  styleUrl: './dayFiveShanghai.scss',
})
export class DayFiveShanghai {
  
  content : string[] = [
    'Am 5. Tag ging es dann zum Jadebuddha-Tempel. Dieser wird noch aktiv von Mönchen genutzt, ist aber gleichzeitig auch ein sehr beliebtes Touristenziel. Der Tempel ist übrigens wegen seinen 2 Buddhas aus Jade, die aus Myanmar kommen, so beliebt.',
    'Es ist ein sehr schöner Tempel mit sehr schönen Figuren, die bis ins kleinste Detail verziert worden sind.',
    'Leider war an diesem Tag das Wetter nicht so gut und es hat viel geregnet. Da ich am Vortag recht lange draußen war, bin ich recht spät zum Tempel gegangen und aufgrund des Wetters ging es danach nur schnell was Essen und dann zurück zum Hotel.',
    'Nach einem kurzen Powernap ging es um 22:30 nach einer Dusche wieder kurz zum Nudel Restaurant und danach nochmal die Skyline anschauen und kurz entspannen. Schlussendlich ging es ins Hotel zum Koffer packen.',
    'An diesem Abend habe ich dann erst die Früchte gegessen. Wie bereits geschrieben, man muss die gelbe Drachenfrucht probieren, die ist sehr süß und sehr lecker!',
    'Die 4 Bilder sind die 4 Himmelskönige, welche zentrale Schutzgötter im chinesischem Buddhismus sind und für die vier Himmelsrichtungen symbolisch stehen. Jeder hat sein eigenes Attribut oder Waffe und bewacht eine Himmelsrichtung'
  ]

  contenAusgaben : string[] = [
    'Ausgaben: 37€, Eintritt Tempel kostenlos, Essen ca. 20€ (2x 10€)',
  ]

  mainPic : Picture = {
    picHeader: 'Buddha',
    picSource: 'Shanghai/Tag5/main.jpg'
  }

  picArray : Picture[] = [
    {
      picHeader: 'Gelbe Drachenfrucht',
      picSource: 'Shanghai/Tag5/draFruGelb.jpg'
    },
    {
      picHeader: 'Essen neben Tempel',
      picSource: 'Shanghai/Tag5/essen.jpg'
    },
    {
      picHeader: 'König, der weit blickt',
      picSource: 'Shanghai/Tag5/figurEins.jpg',
      picDescription: 'Bedeutung: Seine Augen sehen alles. Er überwacht die Welt und hält Dämonen im Zaum ; Richtung: Westen, Farbe: Rot '
    },
    {
      picHeader: 'König des Wachstums',
      picSource: 'Shanghai/Tag5/FigurZwei.jpg',
      picDescription: 'Bedeutung: Er förder Wachstum und Wohlstand, sein Schwert vertreibt das Böse ; Richtung Süden, Farbe: blau, '
    },
    {
      picHeader: 'König, der Land beschützt',
      picSource: 'Shanghai/Tag5/FigurDrei.jpg',
      picDescription: 'Bedeutung: Er bewacht den Osten, sorgt für Harmonie durch Musik und schützt die Lehre ; Farbe: Weiß , Richtung: Osten'
    },
    {
      picHeader: 'König, der viel hört',
      picSource: 'Shanghai/Tag5/figurVier.jpg',
      picDescription: 'Bedeutung: Er ist der reichste der vier, Beschützer des Nordens, Gott des Wohlstands ; Farbe: Grün , Richtung: Norden'
    },
    {
      picHeader: 'Innenhof des Tempels',
      picSource: 'Shanghai/Tag5/innenHof.jpg'
    },
    {
      picHeader: 'Zigarette',
      picSource: 'Shanghai/Tag5/kippeFahrstuhl.jpg',
      picDescription: 'Da hat jemand im Fahrstuhl eine Kippe geraucht :/'
    },
    {
      picHeader: 'Kleine Figuren',
      picSource: 'Shanghai/Tag5/shiny.jpg'
    },
    {
      picHeader: 'Bild an der Wand',
      picSource: 'Shanghai/Tag5/bildWand.jpg'
    },
  ]
}
 