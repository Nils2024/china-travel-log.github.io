import { Component } from '@angular/core';
import { PageContent, Picture } from "../../page-content";
import { CardContent } from "../../card-content/card-content";

@Component({
  selector: 'app-day-five-peking',
  imports: [PageContent, CardContent],
  templateUrl: './dayFivePeking.html',
  styleUrl: './dayFivePeking.scss',
})
export class DayFivePeking {

  content : string[] = [
    'Am 5. Tag ging es dann nach einem erholsamen Schlaf bis 14 Uhr noch zum Tianmen Square. Dafür musste man sich einen Tag vorher registrieren.',
    'Ich bin mit der U-Bahn gefahren und dann ging es schon durch die erste Polizei Kontrolle. Danach musste man sich vor dem Eingang dann noch anstellen, um genauer überprüft zu werden. Das war das nervige: Ich stande über eine Stunde in der Schlange. Man wird dort wirklich sehr genau kontrolliert, Feuerzeuge etc. müssen weg. Da die anscheinend keine Bic Feuerzeuge kennen, haben die dazu nichts gesagt, mein Asthmaspray wurde aber gründlich überprüft.',
    'Nach einer Stunde bei 30°C war man dann doch recht genervt. Am Tianmen Platz selber gibt es nichts wirklich interessantes, man kann ein Foto von Mao Zedong machen, aber wirklich mehr ist da für mich nicht',
    'Es gibt zwar noch das Museum etc., aber das hat mich nicht wirklich interessiert, also war ich nach ca. 15 min wieder draußen und hab was gegessen. Vielleicht habe ich etwas verpasst, aber das hat mich nicht wirklich interessiert, ich wollte lieber was Essen.',
    'Nach dem Essen bin ich noch etwas rumgelaufen und dann schließlich wieder zurück ins Hotel.',
    'Am Abend hab ich mir noch eine kleine Portion Nudeln, glasierte Trauben und 2 Smoothies geholt. Danach ging es dann ans Packen, da ich morgen weiter nach Xian fahren will',
    'Alles in allem kann ich aber sagen: Das Hotel war eine gute Entscheidung. Es ist zwar nicht luxoriös, hatte harte Betten, ein kleines Bad, das gerne mal gestunken hat, ABER die Lage ist extrem gut. U-Bahn 3 min entfernt, Busbahnhof zur chinesischen Mauer und mitten in einer Essens-Meile. Außerdem extrem zentral, und das Hotelpersonal hat mir bei allen Anliegen gerne geholfen. Auch die Betten sind in der 2. Nacht nicht mehr schlimm, man gewöhnt sich dran und es stört einen auch nicht mehr. Daher bin ich der Meinung, dass es eine gute Wahl war.',
    'Zu Peking kann ich sagen: Sehr schöne Stadt, die aber etwas chaotischer beziehungsweise traditioneller ist als Shanghai. Vieles hier ist schön, manches nichts für mich (Verbotene Stadt, Tianmen). Aber definitv eine tolle Erfahrnung!'
    
  ]

  contentPicture : Picture = {
    picHeader: 'Mao Zedong',
    picSource: 'Peking/Tag5/main.jpg'
  }

  pictureArray : Picture[] = [
    {
      picHeader: 'Straße vor Hutong',
      picSource: 'Peking/Tag5/Strasse.jpg'
    },
    {
      picHeader: 'Straße in Hutong',
      picSource: 'Peking/Tag5/StraseFood.jpg'
    },
    {
      picHeader: 'Straße in Hutong',
      picSource: 'Peking/Tag5/StraseFood2.jpg'
    },
    {
      picHeader: 'Liste an Smoothies',
      picSource: 'Peking/Tag5/ListeSmoothies.jpg'
    },
    {
      picHeader: 'Wassermelonen Smoothie',
      picSource: 'Peking/Tag5/Smoothies.jpg'
    },
  ]


}
