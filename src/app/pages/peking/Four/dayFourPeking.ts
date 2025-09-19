import { Component } from '@angular/core';
import { PageContent, Picture } from "../../page-content";
import { CardContent } from "../../card-content/card-content";

@Component({
  selector: 'app-day-four-peking',
  imports: [PageContent, CardContent],
  templateUrl: './dayFourPeking.html',
  styleUrl: './dayFourPeking.scss',
})
export class DayFourPeking {

  contentVerbot : string[] = [
    'Am 4. Tag ging es in die verbotene Stadt. Hier ist man als Ausländer wieder einmal besser dran: Die Chinesen müssen die Tickets im vorhinein, meist ca. 4 Tage vorher, kaufen, während Ausländer vor Ort die Tickets kaufen können.',
    'Also um 8:30 aufstehen, duschen und los gehts. Mit der U-Bahn ist es nicht allzu lange dort hin. Dort werden vorher nochmal die Taschen kontrolliert und alles gefährliche abgenommen. Mir wurde mein heiliges Feuerzeug weggenommen und anschließend weggeworfen, was ich gar nicht cool fande.',
    'Zur Stadt selber kann ich nur sagen: Naja, ist jetzt nicht gerade das schönste oder interessanteste. Ein paar schöne alte Gebäude auf Steinen, kein Baum weit und breit. Hinten gab es noch einen kleinen Garten. Für mich ist die verbotene Stadt also eher ein reinfall gewesen, mein Feuerzeug ist weg und die Stadt ist nicht einmal interessant, schön oder sosnt etwas, keine Ahnung warum da so viele Leute hinwollen',
    'Danach wollte ich noch zum Tianmen Square, dafür musste man sich aber einen Tag vorher registrieren. Dabei hat mir eine freundliche Polizistin dann auch geholfen. Also ist das erst etwas, was ich am nächsten Tag machen kann',
  ]

  contentSommerPalast : string[] = [
    'Danach ging es weiter zum "Neuen Sommerpalast". Das hat rund 1h gedauert, aber war recht einfach per U-Bahn zu erreichen. Die Anlage liegt ganz nordwestlich in Peking, d.h. es ist schon eine ganz schöne Strecke dort hin.',
    'Angekommen am U-Bahnhof ging es 10 min weiter zu Fuß, bis ich beim Tempel angekommen bin. Zu diesem Zeitpunkt war ich immernoch genervt von der verbotenen Stadt. Als ich dann aber in den Park ging und mich umsah, hat sich meine Laune direkt gebessert.',
    'Kurz zur Info: Dieser Park ist sehr groß, es gibt nicht einfach einen Turm und das wars, ich habe knapp 3h in diesem Park verbracht, um alles zu sehen. Aber das wars wert, ein extrem schöner Park, durch den ich gerne gelaufen bin. Es hat richtig Spaß gemacht, alles zu erkunden und teilweise auch zu suchen.',
    'Im Park gibt es einmal die Gebäude die man sieht, wenn man reinkommt. Quasi dahiner, unten am Hügel gibt es aber noch einen riesigen See, und hier und da auch ein paar ganz hübsche Sachen. Einmal z.b. eine kleine Art Tempel mit Teich in der Mitte',
    'Ich kann daher nur sagen, überspringt die Stadt, für mich bis jetzt das langweiligste was ich in China gemacht habe und geht in den Neuen Sommerpalast, lohnt sich viel mehr!',
    'Am Abend gab es dann noch was zum Essen, Schweinefleisch mit Frühlingszwiebeln, sehr lecker!'
  ]

  picVerbot: Picture = {
    picHeader: 'Eingang',
    picSource: 'Peking/Tag4/1Halle1.jpg',
  }

  picPalast: Picture = {
    picHeader: 'Eingang',
    picSource: 'Peking/Tag4/2EingangMain.jpg',
  }

  picVerbotArray : Picture[] = [
    {
      picHeader: 'Ausblick von Ausgang',
      picSource: 'Peking/Tag4/2EingangMain.jpg'
    },
    {
      picHeader: 'Drache im Garten',
      picSource: 'Peking/Tag4/1DracheVorGarten.jpg'
    },
    {
      picHeader: 'Garten',
      picSource: 'Peking/Tag4/1Garten.jpg'
    },
    {
      picHeader: 'Halle',
      picSource: 'Peking/Tag4/1Halle.jpg'
    },
    {
      picHeader: 'Halle',
      picSource: 'Peking/Tag4/1Halle3.jpg'
    },
    {
      picHeader: 'Hof',
      picSource: 'Peking/Tag4/1Hof.jpg'
    },
  ]

  picPalastArray : Picture[] = [
    {
      picHeader: 'Fans und ich',
      picSource: 'Peking/Tag4/2Baddies.jpg'
    },
    {
      picHeader: 'Essen am Abend',
      picSource: 'Peking/Tag4/2Essen.jpg'
    },
    {
      picHeader: 'Fluss im Park',
      picSource: 'Peking/Tag4/2Fluss.jpg'
    },
    {
      picHeader: 'Gang im Park',
      picSource: 'Peking/Tag4/2Gang.jpg'
    },
    {
      picHeader: 'Gemälde',
      picSource: 'Peking/Tag4/2Gemaelde.jpg'
    },
    {
      picHeader: 'Pagode',
      picSource: 'Peking/Tag4/2Pagode.jpg'
    },
    {
      picHeader: 'See im Park',
      picSource: 'Peking/Tag4/2See.jpg'
    },
    {
      picHeader: 'Teich',
      picSource: 'Peking/Tag4/2Teich.jpg'
    },
    {
      picHeader: 'Tempel im Park',
      picSource: 'Peking/Tag4/2Tempel.jpg'
    },
    {
      picHeader: 'Turm im Park',
      picSource: 'Peking/Tag4/2Turm.jpg'
    },
    {
      picHeader: 'Tempel von unten',
      picSource: 'Peking/Tag4/2WasserTempel.jpg'
    },

  ]

}
