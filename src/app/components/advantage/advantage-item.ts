import {Component, Input} from '@angular/core';
import {Advantage} from '../../types/advantage.type';
import {TextLengthPipe} from '../../pipes/text-length-pipe';

@Component({
  selector: 'app-advantage-item',
  imports: [TextLengthPipe],
  templateUrl: './advantage-item.html',
  styleUrl: './advantage-item.scss',
})
export class AdvantageItem {
  @Input() advantage!: Advantage;
  @Input() number!: number;

  constructor() {
  }
}
