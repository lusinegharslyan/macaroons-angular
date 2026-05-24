import {Component} from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  public instagramLink = 'https://instagram.com';
  public phoneNumber: string = "+375 (29) 368-98-68";
}
