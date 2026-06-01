import {Component} from '@angular/core';
import {MenuItem} from '../../types/menu-item.type';
import {CommonModule} from '@angular/common';
import {PhoneFormatPipe} from '../../pipes/phone-format-pipe';

@Component({
  selector: 'app-header',
  imports: [CommonModule, PhoneFormatPipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  public phoneNumber: string = "375293689868";
  public showMenu: boolean = false;
  public menuItems: MenuItem[] = [
    {
      name: "Пироженки",
      link: "products"
    },
    {
      name: "О нас",
      link: "advantages"
    },
    {
      name: "Оформить заказ",
      link: "order"
    },
  ];

  constructor() {
  }

  public openOrCloseMenu(action: boolean): void {
    this.showMenu = action;
  }
}
