import { Component, Input } from '@angular/core';
import {  NzCardModule } from 'ng-zorro-antd/card';

@Component({
  selector: 'app-card-content',
  imports: [NzCardModule],
  templateUrl: './card-content.html',
  styleUrl: './card-content.scss',
})

export class CardContent {

  @Input() picture? : Picture;
  @Input() picture2? : Picture;
  @Input() picture3? : Picture;
  @Input() picture4? : Picture;
  @Input() picture5? : Picture;
  @Input() picture6? : Picture;
  @Input() picture7? : Picture;

  @Input({required: true}) pictureArray? : Picture[];



}

export interface Picture{
    picSource : string,
    picHeader : string,
    picDescription? : string,
}
