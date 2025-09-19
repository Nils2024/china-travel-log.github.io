import { Component } from '@angular/core';
import { PageContent, Picture } from "../../page-content";
import { CardContent } from "../../card-content/card-content";

@Component({
  selector: 'app-day-two-peking',
  imports: [PageContent, CardContent],
  templateUrl: './dayTwoPeking.html',
  styleUrl: './dayTwoPeking.scss',
})
export class DayTwoPeking {

  contentHimmel : string[] = [
    'Am 2. Tag wurde erst einmal ausgeschlafen. Danach ging es zum Himmelsaltar. Das Ticket dafür hat ca. 5€ gekostet.',
    'Über den Himmelsaltar gibt es nicht wirklich viel zu erzählen, kurz zur Geschichte: In der Ming- und Qing-Dynastien wurden hier rituelle Opfer gebracht, um den Himmel um eine gute Ernte zu bitten.' ,
    ' Die Halle des Erntegebetes hat dabei eine runde Form. Damals hat man nämlich geglaubt, die Erde sei quadratisch und der Himmel rund.',
    'Es ist eine sehr schöne und große Anlage, aber es gibt nicht viel darüber zu berichten',
  ]

  contentHouhai : string[] = [
    'Danach ging es weiter nach Houhai. Aber erst, direkt am Ausgang des Parks, ging es noch eine kleine Portion Nudeln zum Essen. Auf dem Weg nach Houhai ging ich an einer Brücke entlang, die atemberaubend aussah, auf dem Fluss sind auch ab und zu Kanufahrer vorbeigepaddelt. Aber aufpassen, hier gibt es auch Mücken (womöglich auch Malaria-Mücken???).',
    'Kurz vor Houhais See und seinen Geschäften läuft man ich einer kleinen Passage entlang und man erkennt bereits, wie es dort wohl aussehen wird. In der Passage gab es bereits kleine Läden für Essen und Trinken, in der man sich auch glasierte Früche holen kann. Ich habe mir einen Spieß mit Trauben und Erdbeeren geholt, den anderen mit Weißdorn-? (das letzt Wort habe ich vergessen, ich habe aber ein Phot davon gemacht). War sehr lecker!',
    'Angekommen am See ist sieht man die Schönheit dieser Gegend, überall teils skurrile Läden, aber natürlich größtenteils Restaurants o.Ä. Dieses Ort muss man gesehen haben, einfach unglaublich schön am Abend mit den Lichtern, lustigen Läden und leckerem Essen.',
    'Dort habe ich dann auch das erste mal Peking-Ente gegessen, war sehr sehr lecker, hat sich definitiv gelohnt!'
  ]

  pic1Main : Picture = {
    picHeader: 'Halle des Erntegebetes',
    picSource: 'Peking/Tag2/Himmelsaltar.jpg'
  }

  picHouhai : Picture = {
    picHeader: 'Houhai',
    picSource: 'Peking/Tag2/HouhaiSee.jpg',
  }


  pic1Array : Picture[] = [
    {
      picHeader: 'Eingangstor',
      picSource: 'Peking/Tag2/1Eingang.jpg',
    },
    {
      picHeader: 'Eingang',
      picSource: 'Peking/Tag2/1EingangGang.jpg',
    },
    {
      picHeader: 'Doppelpavillon',
      picSource: 'Peking/Tag2/Tempel.jpg',
    },
    {
      picHeader: '',
      picSource: 'Peking/Tag2/1EingangFF.jpg',
    },
    {
      picHeader: 'Himmgelsgewölbehalle',
      picSource: 'Peking/Tag2/Kaiserlich.jpg',
    },
  ]
  
  picHouhaiArray : Picture[] = [
    {
      picHeader: 'Unten am Fluss',
      picSource: 'Peking/Tag2/FlussBruecke.jpg',
    },
    {
      picHeader: 'Ausblick von Brücke',
      picSource: 'Peking/Tag2/BrueckeFluss.jpg',
    },
    {
      picHeader: 'Weißdorn Snack',
      picSource: 'Peking/Tag2/2Weißdorn.jpg',
    },
    {
      picHeader: 'Peking-Ente',
      picSource: 'Peking/Tag2/2PekingEnte.jpg',
    },
    {//
      picHeader: 'Ausblick 1',
      picSource: 'Peking/Tag2/HouhaiAusblick.jpg',
    },
    {
      picHeader: 'Ausblick 3',
      picSource: 'Peking/Tag2/HouhaiSeerosen.jpg',
    },
    {
      picHeader: 'Houhai Weg',
      picSource: 'Peking/Tag2/HouhaiWeg.jpg',
    },
  ]
  
}
