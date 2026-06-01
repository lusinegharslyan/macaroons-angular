import {Component} from '@angular/core';
import {PhoneFormatPipe} from '../../pipes/phone-format-pipe';

@Component({
  selector: 'app-footer',
  imports: [PhoneFormatPipe],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  public instagramLink = 'https://instagram.com';
  public phoneNumber: string = "375293689868";

  constructor() {
  }
}
