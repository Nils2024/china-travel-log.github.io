import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';
import { CardContent } from "../../card-content/card-content";


@Component({
  selector: 'app-day-four-shanghai',
  imports: [PageContent, CardContent],
  templateUrl: './dayFourShanghai.html',
  styleUrl: './dayFourShanghai.scss',
})
export class DayFourShanghai {

  tigerHillContent : string[] = [
    'Am 4. Tag ging es nach Suzhou. Das Ticket von Shanghai hat ca. 5€ gekostet. Ich bin um ca 14 Uhr losgefahren und um 15 Uhr angekommen. Es sah kurz nach Regen aus, ich hatte aber Glück und konnte den Regen vertreiben. Auf der Zugfahrt bin ich auch kurz eingeschlafen, der Schaffner hatte mich zum Glück kurz vor Suzhou geweckt.',
    'Angekommen in Suzhou ging es erst einmal zum "Tiger Hill". Das ist ein größerer Park, bzw. ein Landschaftsgebiet, der heutzutage als grüner Rückzugsort in Suzhou verwendet wird.',
    'Der Park ist unglaublich schön, er ist, wie der Name schon sagt, ein Hügel. Wenn man in den Park kommt ist auf der untersten Ebene viel Natur mit 1 2 Flüssen, und auch einem Waldabschnitt. In diesem gibt es auch einen kleinen Bambuswald, war sehr schön.',
    'Wenn man den Hügel weiter nach oben läuft, findet man viele alte Häuser mit Buddha-Statuen. Man kann die Szenerie leider nicht beschreiben, man muss es einfach selber gesehen haben.',
    'Auf dem Weg nach oben sieht man auch viele chinesische Frauen, die sich traditionell kleiden und davon einige Fotos machen, teils sehr professionell mit extra Beleuchtung oder gar einer Kiste voll Equipment.',
    'Der Eintritt hat run 10€ gekostet, fyi',
  ]

  pingjiangContent : string[] = [
    'Um ca. 18:30 Uhr ging es dann weiter zur Pingjiang Road, das ist eine kleine, alte Fußgängermeile mit vielen kleinen Läden. Hier kann man sich mit allerlei chinesischen Süßigkeiten und Gerichten verwöhnen',
    'Die kleine Straße ist auch sehr schön und hat seinen eigenen kleinen Charme, ein kleiner Fluss, der beide Seiten trennt, durch den ab und zu auch kleine Boote fahren.',
    'Danach ging es auch wieder zurück zum Bahnhof in Suzhou, wobei ich auf den Weg auf einen kleinen Obstladen gestoßen bin, dort habe ich mir 2 Maracuja, 1 gelbe Drachenfrucht & 1 lila Drachenfrucht gekauft. Ich würde definitiv die gelbe Empfehlen, die war unglaublich süß! Vielleicht hatte ich aber auch nur Glück mit dieser :). Jedoch hatte ich die Zeit völlig aus den Augen verloren und musste dann schnell zum Bahnhof rennen, wo ich den Zug nicht finden konnte und blöd rumstand und mich umsah. 2 nette Afrikaner hatten mir dann geholfen und gesagt, wo ich hin muss, um zu erfahren wo denn mein Zug abfährt, ohne die wäre ich aufgeschmissen gewesen, sehr nette Leute! Dann zu einem Service-Center gegangen und die konnten mir sagen wo ich hinmuss, zu diesem Zeitpunkt hatte ich nur noch 5 min bis mein Zug abfährt. Also dort hin gesprintet, schnell durch den Security-Check gekommen und dann, 2 min vor Abfahrt am Zug angekommen.',
    'Im Zug hat mich auch ein Chinese ein bisschen vollgequatscht, aber es war an sich ganz lustig, ich glaub der war ein bisschen besoffen oder einfach nur sehr sehr gut drauf, vielleicht zu oft am Johnson gezogen',
  ]

  abendContent : string[] = [
    'Am Abend ging es dann erstmal ins Hotel zurück. Ich hatte aber noch Hunger, also bin ich mit dem Taxi zum Bund gefahren, um dort was zu essen, ich kann den Laden nur empfehlen, "Yamacho Noodle Soup".', 
    'Dort kam dann ein Youssef, ein Marokkaner der in China studiert, auf mich zu und fragte, ob ich hier gute Clubs kenne. Ich hab mich ein wenig mit ihm unterhalten, dann kam noch sein kleinerer Bruder zu uns. Danach haben wir uns gut über Gott und die Welt unterhalten und sind zusammen Feiern gegangen',
    'Es war ein sehr guter Abend, den ich nur hatte, weil ich mein Feuerzeug verloren hatte und danach gesucht habe. Die beiden Marokkaner waren auch sehr nette Menschen, ich wünsche ihnen nur das beste'
  ]

  ausgabenContent: string[] = [
    'Ausgaben: 114€, Feiern ca. 40€, Zug + Tickets ca. 20€, viel Snacks gekauft und probiert ca. 10€',
  ]

  tigerHillPic : Picture = {
    picHeader: 'Tiger Hill Pagode',
    picSource: 'Shanghai/Tag4/mainPicTiger.jpg',
  }

  pingjiangPic : Picture = {
    picHeader: 'Pinjiang Road',
    picSource: 'Shanghai/Tag4/streetMain.jpg',
  }

  eveningPic : Picture = {
    picHeader: 'Mein Essen am Abend',
    picSource: 'Shanghai/Tag4/foodEvening.jpg'
  }

  tigerHillPicArray : Picture[] =[
    {
      picHeader: 'kleiner Bambuswald',
      picSource: 'Shanghai/Tag4/bambus.jpg',
    }
    ,{
      picHeader: 'Buddha Statue',
      picSource: 'Shanghai/Tag4/buddha.jpg',
    },
    {
      picHeader: 'Model und ich',
      picSource: 'Shanghai/Tag4/me.jpg',
    },
    {
      picHeader: 'Fluss im Park',
      picSource: 'Shanghai/Tag4/river.jpg',
    },
    {
      picHeader: 'Die Pagode ganz oben',
      picSource: 'Shanghai/Tag4/tigerHill.jpg',
    }
  ]

  pingjiangPicArray : Picture[] = [
    {
      picHeader: 'Brücke auf der Pingjiang Road',
      picSource: 'Shanghai/Tag4/bridge.jpg',
    },
    {
      picHeader: 'Weitere Straße',
      picSource: 'Shanghai/Tag4/streetTwo.jpg',
    },
    {
      picHeader: 'Rückfahrt',
      picSource: 'Shanghai/Tag4/train.jpg',
    }
  ]


}
