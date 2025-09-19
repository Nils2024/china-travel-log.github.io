import { Component } from '@angular/core';
import { PageContent, Picture } from "../../page-content";
import { CardContent } from "../../card-content/card-content";

@Component({
  selector: 'app-day-three-peking',
  imports: [PageContent, CardContent],
  templateUrl: './dayThreePeking.html',
  styleUrl: './dayThreePeking.scss',
})
export class DayThreePeking {

  contentMauer : string[] = [
    'Am 3. Tag ging es dann endlich zu einem der Highlights der Reise: der chinesischen Mauer. Dafür musste man aber früh aufstehen um früh beim Bus zu sein. Glücklicherweise war die Bushaltestelle nur 10 min Fußmarsch von meinem Hotel entfernt. Dort dann für 40€ das ganze Paket gebucht und los gehts!',
    'Die Fahrt hat rund 2h gedauert und die Begleiterin hat locker 30 min davon auf chinesisch irgendwas erzählt, war ein wenig nervig :/ . Angekommen und kurz nach 10 ging es für mich dann erstmal was zum Essen holen. Dort gab es einen subway, wovon ich mir erstmal 2 kleine Subs reingehauen habe. Das war, wie sich später herausstellen wird, ein Fehler. Dazu gab es vom Shop nebenan noch ein kleinen Smoothie, sollte Granatapfel gewesen sein. Kurz aufs Klo und los ging die Reise...',
    'Man ging den Berg nach oben zur Gondel, die einen nach oben auf die Mauer fuhr. Oben angekommen war man an Wachposten xy. Die Wachposten hatten alle eine Nummer. Ich bin erst einmal nach links gegangen. Das Wetter war gut und schlecht, es war bewölkt, d.h. man hat einen schlechteren Ausblick gehabt, aber dafür hat die Sonne einem nicht den Nacken verbrannt. Ich fande das Wetter daher doch gut. Fyi: In Peking hatte es bei mir immer ca. 27-28°C, dort hatte es Höchsttemp. 23°C, also ein wenig "kälter" als in Peking',
    'Nun zur Mauer: Es ist unbeschreiblich schön dort oben, der Ausblick, die Natur, einfach alles. Leider wurde, wie auf einem meiner Bilder zu sehen, dieser Teil restauriert / neu aufgebaut, aber trotzdem ist es der Hammer! Man fühlt sich einfach frei dort oben. Außerdem hat man ab und an einem Wachposten die Möglichkeit, nach oben zu gehen und sich dort die Umgebung anzuschauen. Auch gab es in Wachposten ab und zu Leute, die Trinken verkauft haben.',
    'Sehr wichtig: Falls ihr auch einmal dorthin gehen solltet, nehmt mindestens 1l Wasser / Person mit, das geht schneller weg als ihr denkt!',
    'Egal, weiter: Auf der Mauer angekommen ging es, wie gesagt, nach links. Das ist aber einfacher gesagt als getan, da man durchaus die ein oder andere Stufe / Treppe, die nicht genormt ist, erklimmen muss. Und mit 2 Subs im Magen ist das nach einiger Zeit nochetwas anstrengender. Das hat mein Tempo ordentlich verlangsamt. Und, da es alleine links einen sehr langen Weg gibt, war ich dort alleine 2 Stunden unterwegs. Also einmal links gaaaanz nach hinten, und dann das ganze wieder zurück. Am Tag davor hat es auch geregnet, das heißt einige Steine waren teils auch rutschig. Und da diese Steine mir (1,77) teils bis zum Knie gingen, musste man echt aufpassen, da ich selber 1-2 mal abgerutscht bin und fast hingeflogen wäre.',
    'Der Weg hat sich aber gnaz klar gelohnt, dann ging es denselben Weg zurück und nach insgesamt 2 Stunden war man wieder am Eingang. Dann ging es noch weiter nach Rechts. Das ist aber der "kürzere" Weg. Bei Wachposten Nr. 6 führt dann die Rodelbahn nach unten, jedoch gibt es weiter rechts noch einen Posten, den man sehen muss. Vom Start bis rechts hinten und wieder zu Posten Nr. 6 hatte ich so 1,5 Stunden gebraucht, also ein wenig kürzer als links, aber mit endlich verdauten Sandwiches.',
    'Dann ging es noch nach unten mit der Rodelbahn, was sehr viel Spaß gemacht hat, und danach zurück zum Bus und ab ins Hotel',
  ]

  contentAbend : string[] = [
    'Am Abend ist nicht mehr viel passiert, außer das ich mir einen leckeren Pflaumen-Smoothie geholt habe, der ist unglaublich lecker gewesen.',
    'Außerdem hatte ich dann nochmal eine Portion Peking-Ente, war wieder sehr sehr lecker.',
    'Was ich aber hier zeigen möchte ist die schöne Einkaufsstraße, die ebenfalls direkt neben meinem Hotel lag. Am Eingang ging man durch einen schönen Bogen, gegenüber an der Straße gab es ein schönes Gebäude im klassisch-chinesischem Stil. Daher muss ich mittlerweile sagen: Das Hotel könnte keine bessere Lage haben, alles was man will ist mit dem Fuß erreichbar.',
    'Den Bogen etc. habe ich nochmal als Fotos hier beigefügt'
  ]

  picMauer : Picture = {
    picHeader: 'Mauer',
    picSource: 'Peking/Tag3/Mauer1.jpg',
  }

  picAbend : Picture = {
    picHeader: 'Gebäude gegenüber',
    picSource: 'Peking/Tag3/HochGebäude.jpg'
  }

  picMauerArray : Picture[]= [
    {
    picHeader: 'Gondel nach oben',
    picSource: 'Peking/Tag3/Gondel.jpg'
  },
  {
    picHeader: 'Henkel',
    picSource: 'Peking/Tag3/Henkel.jpg'
  },
  {
    picHeader: 'Mauer Bild 2',
    picSource: 'Peking/Tag3/Mauer2.jpg'
  },
  {
    picHeader: 'Mauer Bild 3',
    picSource: 'Peking/Tag3/Mauer3.jpg'
  },
  {
    picHeader: 'Mauer & Ich',
    picSource: 'Peking/Tag3/MauerIch.jpg'
  },
  {
    picHeader: 'Runter rodeln',
    picSource: 'Peking/Tag3/RunterRodel.jpg'
  },
  {
    picHeader: 'Tausendfüßler???',
    picSource: 'Peking/Tag3/Tier.jpg'
  },
  ]

  picAbendArray : Picture[] = [
    {
      picHeader: 'Essen',
      picSource: 'Peking/Tag3/PekingEnte.jpg'
    },
    {
    picHeader: 'Pflaumen-Drink',
    picSource: 'Peking/Tag3/PflaumenDrink.jpg'
  },
  {
    picHeader: 'Tor zur Meile',
    picSource: 'Peking/Tag3/Tor.jpg'
  },
  ]



}
