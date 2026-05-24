import {Component} from '@angular/core';
import {MenuItem} from '../../types/menu-item.type';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  public phoneNumber: string = "+375 (29) 368-98-68";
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

  public openOrCloseMenu(action: boolean): void {
    this.showMenu = action;
  }
}
