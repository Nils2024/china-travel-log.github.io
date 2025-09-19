import { Component, Input } from '@angular/core';
import {  NzCardModule } from 'ng-zorro-antd/card';

@Component({
  selector: 'app-page-content',
  imports: [NzCardModule],
  templateUrl: './page-content.html',
  styleUrl: './page-content.scss',
})

export class PageContent {

  @Input() picture? : Picture;
  @Input() picture2? : Picture;
  @Input() picture3? : Picture;
  @Input() picture4? : Picture;
  @Input() contentText? : string;
  @Input({required: true}) contentTextArray!: string[];

  @Input({required: true}) contentHeader! : string;

  cardWidth: number = 240;
  cardWidthMobile : number = 180;

}

export interface Picture{
    picSource : string,
    picHeader : string,
    picDescription? : string,
}
