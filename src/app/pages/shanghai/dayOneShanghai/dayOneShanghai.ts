import { Component } from '@angular/core';
import { PageContent, Picture } from '../../page-content';


@Component({
  selector: 'app-welcome',
  imports: [PageContent],
  templateUrl: './dayOneShanghai.html',
  styleUrl: './dayOneShanghai.scss',
})
export class DayOneShanghai {

  contentText: string[] = [
    'Nach einer Flugdauer von ca. 11 Stunden werden kurz vor Ankuft Zettel verteilt, auf welchen man seine Daten wie Reisepass Nummer, Grund des Aufenthaltes etc abgefragt werden.',
    'Beim Beginn des Landeanfluges kann man erkennen, wie ca. 23 mio. Menschen in Shanghai Leben, Hochhaus Blöcke nebeneinander, nicht vergleichbar mit Städten aus Deutschland.',
    'Danach nimmt man sein aufgegebenes Gepäck ab und fährt zu seinem Hotel. Am Flughafen hat man außerdem die Möglichkeit, schnell ein Taxi zu bekommen. Dabei muss man nur den Schildern hinterher laufen, die einen den Weg zu den Taxi-Ständen weisen. Die Preise sind sehr erschwinglich, meine Fahrt vom Flughafen PVG in die Innenstadt, mit einer Dauer von rund 50 minuten, hat 284cny gekostet, das sind inkl. alipay Gebühren knapp 36€.',
    'Der Taxifahrer war sehr nett, trotz Sprachbarriere konnte man mit Übersetzer-Apps einige nützliche Dinge aufschnappen. Später im Hotel hat er mir außerdem noch ein paar Nachrichten auf WeChat geschrieben und mir die Stadt Suzhou und Hangzhou empfohlen.',
    'Ich wollte nach dem langen Flug erst einmal eine Rauchen und dachte nicht, das man so schnell ein Taxi bekommt. Ich bin daher mit der Zigarette im Mund schon im Taxi gewesen, was der Fahrer gesehen hat und mir direkt ein Feuerzeug angeboten. Ich habe ihn daraufhin von mir eine Zigarette gegeben, am Ende der Fahrt habe ich ihm noch eine gegeben, woraufhin er mir ein Sturmfeuerzeug von ihm gab. Sehr netter Taxifahrer!',
    
  ]

  contentHotel: string[] = [
    'Angekommen im Hotel, "The Magnificent International", ging alles ruck-zuck, Reisepass vorgelegt und fertig, Zimmerkarte bekommen und das wars. Das Zimmer ist sehr geräumig, klimatisiert und hat einen Kühlschrank. Für 232€ für 5 Nächte (knapp 50€/Nacht) kann man sich hier definitiv nicht beschweren. Gebucht hatte ich das "Deluxe Zimmer mit Queensize-Bett".',
    'Nach einer kleinen Pause inkl. Dusche ging es dann am Abend nach draußen, vorbei an einem kleinen Laden, bei dem ich mir eine Packung Zigaretten und ein Softgetränk, das etwas nach Tee geschmeckt hat, gekauft habe.',
    'Danach ging es weiter zur U-Bahn, mit welche ich zur Nanjing Road gefahren bin. Es gab anfangs ein wenig Schwierigkeiten, ein Ticket zu kaufen, aber das hat schlussendlich geklappt und hat nur 1,20€ gekostet. Die U-Bahn ist sehr sauber und sehr schnell, und für das Geld unschlagbar',
    'Angekommen in der Nanjing Road sieht man viele Menschen und viele Läden, die Snacks, Getränke (wie Zuckerrohr-Saft), Essen verkaufen. Hier muss man jedoch aufpassen, hier gibt es auf Scammer',
    'Am Ende der Fußgängerzone hat man dann einen Ausblick auf die Skyline von Shanghai, sehr schöne Gebäude, alles Gebäude beleuchtet.',
    'Schlussendlich ging es für mich dann noch zu McDonalds was essen und anschließen in einen Family Mart, wo ich mir 2 Hähnchen-Spieße gekauft hatte',
    'Die Bezahlung lief alles einwandfrei über AliPay, welches sehr einfach zu benutzen ist, ab und für die Navigation nutzt man einfach die chinesische Alternative zu Google Maps, welche einem alle Transportmittel anzeigt, U-Bahn Taxi etc.'
  ]

  ausweisKarte: Picture = {
    picSource: 'Shanghai/Tag1/AusweisKarte.jpg',
    picHeader: 'Einreise-Karte'
  }

  hochhausBild: Picture = {
    picSource: 'Shanghai/Tag1/Hochhaus.jpg',
    picHeader: 'Hochhäuser aus der Luft'
  }

  skyline: Picture = {
    picHeader: 'Skyline', 
    picSource: 'Shanghai/Tag1/Skyline.jpg'
  }

}
