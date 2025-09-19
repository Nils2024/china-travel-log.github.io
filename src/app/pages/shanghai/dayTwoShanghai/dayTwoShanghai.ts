import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';
import {  NzCardModule } from 'ng-zorro-antd/card';
import { CardContent } from "../../card-content/card-content";

@Component({
  selector: 'app-dayTwoShanghai',
  imports: [NzCardModule, PageContent, CardContent],
  templateUrl: './dayTwoShanghai.html',
  styleUrl: './dayTwoShanghai.scss',
})
export class DayTwoShanghai {

  content = [
    'Am zweiten Tag ging es zum Yuyuan Garden, entstanden in der Ming-Dynastie um 1560. Dieser wurde während des ersten Opiumkrieges und zweiten Japanisch-Chinesischem Krieg teils zerstört und in den 1950er Jahren restauriert. Mit einem Eintrittsgeld von 5€ ist es definitiv einen Besuch wert, es gibt aber nichts aufregendes darüber zu berichten.',
    'Danach kann man sich aber noch einen alten Platz anschauen mit vielen alten Gebäuden, in denen es Essen, Trinken und Souveniere zu kaufen gibt. Es soll am Abend sehr schön mit Lichtern verziert sein.',
    'Der Eintritt hierfür hat lediglich 40cny gekostet (5€), was ein Schnäppchen ist. Ich hatte jedoch nur ca 30min Zeit, da der Tempel bereits um 16:30 dicht gemacht wurde. Die Zeit hat aber meiner Meinung nach ausgereicht, ich würde aber eine Stunde als ideale Zeit sehen.',
  ]

  contentTianzifang = [
    'Nach dem Yuyuan Garten und einer kleinen Pause ging es weiter, erst einmal mein Feuerzeug aufladen, danach zur U-Bahn. Von dort aus ging es zum Tianzifang Viertel.',
    'Bis man aber ersteinmal dort ankommt kann es noch ein wenig dauern, ich musste einmal in der U-Bahn umsteigen, und dann noch 10 min laufen. Da ich aber falsch gelaufen bin und an einer 8-spuigen Straße entlang lief, an der es für 5min keine Ampel gab, wurden darauf eher 15-20min.',
    'Im Tianzifang Viertel gibt es schöne kleine Gassen, mit kleinen Läden und kleinen Restaurants. In einem habe ich einen Fächer + Hülle gekauft, hat knapp 30€ gekostet, ich glaube ich wurde verarscht. Ist mir aber erst im Nachhinein aufgefallen. Ausßerdem habe ich mir für 5€ einen kleinen Snack geholt, das waren Taschen gefüllt mit Schweinefleisch (die kleinen auf dem Bild) und mit Rind (die längeren). Zumindest laut Verkäufer, ich glaube ihm da einfach mal.',
    'Danach ging es wieder zurück. Dann sah ich ein mittelgroßes Restaurant, in dem andere Chinesen aßen. Dort habe ich mir eine kleine Portion Nudelsuppe mit "braised beef" geholt. Es war sehr lecker, jedoch musste ich mich erst an die Stäbchen gewöhnen, und die Suppe war sehr heiß. Ich habe sehr lange für eine normale Portion gebraucht, aber die Leute neben mir waren nicht schneller. Dabei habe ich das erste mal die Esskultur kennengelernt, schmatzen und schlürfen ist in China am Tisch nicht selten, schafft aber meiner Meinung nach eine entspanntere Atmosphäre. Alle sind beim Essen selbstverständlich mit den Augen nur am Handy',
    'Nach der sehr leckeren Suppe ging es dann zurück ins Hotel, dieses mal wusste ich den Weg. Dort habe ich noch 2 Spaßgetränke gekauft und mich dann auf die Straße gesetzt.',
    'Dabei kam eine alte Frau zu mir, die etwas Geld wollte. Aber, da in China fast ausschließlich per Handy gezahlt wird, wollte Sie das Geld per Alipay haben und hat mir sofort ihren QR-Code gezeigt. War auf jeden Fall mal eine Erfahrung. Wenn sie mich verarschen will, verarsche ich sie: Sie hatte eine große Zahnlücke, woraufhin ich ihr erstmal eine Zigarette anbot. Fande Sie anscheinend auch so witzig wie ich.',
    'Im Hotel habe ich einen Russen aus Kasan kennengelernt, der wenig Englisch konnte, aber verständigen ging halbwegs.'
  ]

  contentImageOne : Picture = {
    picHeader: 'Yuyuan Garden', 
    picSource: 'Shanghai/Tag2/MainContentPic.jpg',
    picDescription: 'Die Atmosphäre im Yuyuan Garden'
  }

  contentImageTwo: Picture = {
    picHeader: 'Eingang Tianzifang',
    picSource: 'Shanghai/Tag2/mainPicTian.jpg'
  }

  contentAusgaben = [
    'Meine Ausgaben an diesen Tag: Metro: 5,50€;     Trinken:5€ ;     Fächer: 30€;    Snack: 4,50€;     Essen im Restaurant: 3€;     Zigaretten: 4€,     Eintritt Garten: 5€;',
    'Insgesamt: 57,2€'
  ]

  images : Picture[] = [
    {
      picHeader: 'Spielender Drache',
      picSource: 'Shanghai/Tag2/dragonOne.jpg',
    },
    {
      picHeader: 'Gebäude am Platz',
      picSource: 'Shanghai/Tag2/oldTownAnime.jpg',
    },{
      picHeader: 'Gebäude am Platz',
      picSource: 'Shanghai/Tag2/oldTownOne.jpg',
      picDescription: 'Das ist angeblich ein taoistischer Tempel'
    },{
      picHeader: 'Straße am Platz',
      picSource: 'Shanghai/Tag2/oldTownStreet.jpg',
    },{
      picHeader: 'Polizeistation am Platz',
      picSource: 'Shanghai/Tag2/policeStation.jpg',
    },
    {
      picHeader: 'Haus im Garten',
      picSource: 'Shanghai/Tag2/TowerOne.jpg',
    },
  ]

  imagesTian : Picture[] = [
    {
      picHeader:'Mein Snack',
      picSource:'Shanghai/Tag2/essenTian.jpg'
    },
    {
      picHeader:'Erste Verzierung',
      picSource:'Shanghai/Tag2/gangTian.jpg'
    },
    {
      picHeader:'Zweite Verzierung',
      picSource:'Shanghai/Tag2/gangTian2.jpg'
    },
    {
      picHeader:'Keine Verzierung',
      picSource:'Shanghai/Tag2/gangTian3.jpg'
    },
    {
      picHeader:'Nebengasse',
      picSource:'Shanghai/Tag2/gasseTian.jpg'
    },
  ]
    
  

   

}
