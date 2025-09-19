import { Component } from '@angular/core';
import { PageContent, Picture } from "../../page-content";
import { CardContent } from "../../card-content/card-content";

@Component({
  selector: 'app-day-one-peking',
  imports: [PageContent, CardContent],
  templateUrl: './dayOnePeking.html',
  styleUrl: './dayOnePeking.scss',
})
export class DayOnePeking {

  content : string[] = [
    'Am 8.9. ging es dann weiter nach Peking. Also um 10:30 aufgestanden, geduscht und Sachen gepackt. Um 11:40 Uhr dann ausgecheckt und ein Taxi per Didi gerufen, das kam nach ca. 5min an',
    'Angekommen am Bahnhof, der Gott sei Dank, sehr übersichtlich ist, hatte ich noch ca. 40 min Zeit, bevor mein Zug losfährt, also ca. 30 min bevor man durch das check-in kann. Das habe ich genutzt und mir 1 250ml Monster, 2 Dumblings und 1 Maiskolben zum Essen geholt, alles zusammen nur knapp 3€ und hat sehr lecker geschmeckt, eins war mit Fleisch und eins mit Gemüse / Pilze.',
    'Mit dem Zug bin ich dann um 12:55 Uhr losgefahren und um ca. 17:30 Uhr angekommen. Während der Fahrt gab es ein paar Zwischenstopps, wie in Suzhou oder Nanjing. Die Fahrt war relativ angenehm, die Beinfreiheit war in Ordnung für die Strecke und man hatte sogar eine Steckdose am Platz. Vom Bahnhof aus dauerte es dann ca. 20 min bis ich beim Hotel angekommen bin.',
    'Mein Hotel ist das Beijing Hyde Courtyard, welches für 5 Nächte 250€ kostet. Die Hotels in Peking sind, verglichen mit Shanghai, teuerer (meiner Einschätzung nach). Das Hotel ist im klassischen (Hutong) Stil gehalten, welches teils modernisiert worden ist. Das Zimmer hat 2 Einzelbetten, die sehr hart sind (was ich gelesen habe chinesischer Standart). Das Bad ist sehr klein, es hat einen kleinen Duschbereich, wo man grade so reinpasst und eine auch sehr kleine Toilette, die gefühlt tiefer gelegt wurde. Es hat auch kein Fenster, nur in den Innenhof, welches mit einer Gardine im Zimmer dicht gemacht werden kann. Verglichen mit dem alten Hotel also deutlich weniger Luxus, aber es hat mehr Flair. Was jedoch nicht schön ist: Der Abfluss riecht zeitweise immer nach Kacke, am späten Abend / Nacht riecht es aber nicht mehr.',
    'Daher habe ich mein altes Hotel mit viel Platz und mehr Luxus vermisst. Was interessant ist, das alte Hotel hatte nur 7.8 Sterne und war günstiger, und dieses Hotel in Peking hat 8.2 Sterne, obwohl ich nach kurzer Recherche gesehen habe, das mehrere Leute das Problem mit dem Geruch vom Abfluss hatten.',
    'Es liegt dafür aber in einer sehr belebten Gegend, die gefüllt ist von kleinen Restaurants und Läden. Auch die U-Bahn ist nicht allzu weit entfernt. Das Personal ist auch sehr nett, ein Herr hat mir viel erklärt, z.b. wie man am besten zur chinesischen Mauer kommt und wo man gut Essen kann.',
    'Am Abend bin ich dann nur in einen kleinen Park gefahren, um meine davor gegessenen Nudeln zu verdauen. In dem Restaurant hat es auch nach Abfluss gerochen. Die Nudeln waren aber sehr lecker, die waren in einer dickflüssigen Sauce und hatten "dry" im Namen',
    'Mein erster Eindruck von Peking war: deutlich chaotischer! Die Taxifahrt vom Bahnhof zum Hotel war deutlich anders. Während in Shanghai auch irgendwie gefahren wird, wird nicht gehupt und die Leute sind sehr entspannt beim Fahren, auch wenn sie selber und andere hier und da sich reindrängeln. In Peking war das anders, es wird gehupt bei solchen Manövern, der Taxifahrer ist aggressiver gefahren und war genervt von diesen Fahrverhalten. Zu dem Zeitpunkt hatte ich Shanghai definitiv vermisst. Als ich dann aber zurück von meinem kurzem Spaziergang kam und ich mir ein Spaßgetränk geholt hatte, hab ich mich entspannt und fand es dann eigentlich auch sehr schön, mal etwas anderes zu erleben. In meinem Hotelzimmer hat es dann auch nicht mehr gestunken, woraufhin ich den Abend ausklingen ließ'
  ]

  contentAusgaben : string[] = [
    'Ausgaben: Zugfahrt: 85€, Essen Trinken Taxi: 26€',
  ]

  contentPic : Picture = {
    picHeader: 'Die Zugfahrt', 
    picSource: 'Peking/Tag1/main.jpg',
  }

  picArray : Picture[] = [
    {
      picHeader: 'Mein Abendessen',
      picSource: 'Peking/Tag1/nudeln.jpg'
    },
    {
      picHeader: 'Abend ausklingen lassen',
      picSource: 'Peking/Tag1/abend.jpeg'
    },

  ]

}
