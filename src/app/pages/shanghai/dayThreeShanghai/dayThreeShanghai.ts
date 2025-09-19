import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';
import { CardContent } from "../../card-content/card-content";

@Component({
  selector: 'app-dayThreeShanghai',
  imports: [PageContent, CardContent],
  templateUrl: './dayThreeShanghai.html',
  styleUrl: './dayThreeShanghai.scss',
})
export class DayThreeShanghai {

  mainPic : Picture = {
    picDescription: 'Die Brücke an der ich weiter unten mein Essen genossen habe, am Abend wunderschön anzusehen',
    picHeader: 'Brücke',
    picSource: 'Shanghai/Tag3/Bruecke.jpg',  
  }

  content : string[] = [
    'An diesem Tag habe ich bis 15 Uhr geschlafen, das erste mal richtig. Ursprünglich wollte ich nach Suzhou, aber dafür war es zu spät. Deswegen ging es dann nach Qibao.',
    'Um nach Qibao zu kommen, muss man ca. 30 Minuten mit der U-Bahn fahren, da es im östlichsten Teil Shanghais liegt. Trotz der 30 minütigen Fahrt kostet das Ticket nur knapp 1€. ',
    'Nach Ankunft in der U-Bahn Station von Qibao musste man weitere 15 Minuten laufen, um in der Altstadt anzukommen. Wenn man aber durch kleinere Straßen lief, bekam man schon einen Vorgeschmack.',
    'In der Altstadt angekommen sieht man das China, wie man es sich vor vielen Dekaden vorstellt, kleine Gassen, schöne alte Häuser mit den typisch chinesischen Lampions und etwas Natur. Unfassbar schön!',
    'In den Gassen gab es dann verschiedene kleine Läden, die jede Art von Essen verkauft haben. Ich habe mir kleine Hänchenteile und 4 Fleischspieße gekauft (Schwein und Rind). Allerdings war die Hähnchenpoirtion sättigender als gedacht, weshalb ich die anderen Spieße wegwerfen musste.',
    'Gegessen hatte ich in einem kleinen Pavillon neben der Brücke, eine unglaubliche Atmosphäre',
    'Außerdem habe ich mir noch getrocknete Früchte, grüne Bohnen "Kuchen" und eine weiße, pudding-artige Süßigkeit gekauft. War sehr lecker. Des weiteren gab es jede Menge Smoothie Stände, wo ich mir einen Drachenfrucht-Birne Smoothie und einen andereren lila Saft gekauft hatte. Die Frucht, aus der der Saft gemacht wurde kannte ich nicht, war aber lecker, habe ich aber noch nie von gehört.',
    'Nach einem ausgiebigen Rundlauf in der Altstadt ging es dann zurück, woraufhin ich im "Link Park" Einkaufzentrum gelandet bin. Vom Erdgeschoss bis zur höchsten Etage gab es fast ausschließlich Klamottenläden, doch im unteren Geschoss gab es Essen und trinken. Dort hatte ich eine kleine Portion Rindfleisch mit Gemüse (welches weiß ich nicht) mit Reis, es hat phänomenal geschmeckt. Dazu hatte ich noch einen "grüne Bohnen Smoothie", welcher nicht der Hit war. Zum Glück waren die Bohnen aber unten im Becher, dadurch konnte man nur das Wasser ohne die Bohnen trinken, das war zugegebenermaßen recht lecker und vor allem erfrischend.',
    'Dann habe ich mir noch einen Mangostan Smoothie geholt, muss man getrunken haben! Den habe ich dann am Ausgang getrunken und den Abend ausklingen lassen. Das praktische war: Das Ende der Mall war direkt am U-Bahn Eingang!',
    'Schlussendlich kann ich sagen: Ich kann jeden nur empfehlen, am Abend hier vorbeizuschauen, es lohnt sich definitiv! Es herrscht eine unglaublich schöne Stimmung, es ist wunderschön und das Essen und Trinken ist der Wahnsinn.',
  ]

  contentAusgaben: string[] = [
    'Trinken: 10€ ;     Metro: 2€;     Essen: 13€',
    'Habe keine Lust den Rest auszurechnen, war auf jeden Fall recht günstig alles, die Smoothies haben jeweils so 3€ gekostet, das Essen knapp 7€ pro Mahlzeit',
    'Insgesamt: 35€'
  ]

  images : Picture[] = [
    {
      picHeader: 'Hinter der Brücke',
      picSource: 'Shanghai/Tag3/geschaeftBaum.jpg',
    },
    {
      picHeader: 'Haus an Brücke',
      picSource: 'Shanghai/Tag3/haus.jpg',
    },
    {
      picHeader: 'Die straße davor',
      picSource: 'Shanghai/Tag3/StraßeDavor.jpg',
    },
    {
      picHeader: 'Schwein',
      picSource: 'Shanghai/Tag3/schwein.jpg',
    },
    {
      picHeader: 'Essen in der Mall',
      picSource: 'Shanghai/Tag3/essenMall.jpg',
    },
    {
      picHeader: 'Drachenfrucht',
      picSource: 'Shanghai/Tag3/draFru.jpg',
    },
    {
      picHeader: 'Mangoste',
      picSource: 'Shanghai/Tag3/smoothieMangoste.jpg',
    },
    {
      picHeader: '???',
      picSource: 'Shanghai/Tag3/snackWeis.jpg',
    },
    {
      picHeader: 'Getrocknete Früchte',
      picSource: 'Shanghai/Tag3/snackFrucht.jpg',
    },
    {
      picHeader: 'Kuchen',
      picSource: 'Shanghai/Tag3/snackKuchen.jpg',
    },

  ]

}
