import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Advantage} from './types/advantage.type';
import {Product} from './types/product.type';
import {Header} from './components/header/header';
import {Footer} from './components/footer/footer';
import {ProductService} from './services/product.service';
import {AdvantageItem} from './components/advantage/advantage-item';
import {ProductItem} from './components/product/product-item';
import {CartService} from './services/cart.service';
import {ButtonEffect} from './directives/button-effect';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, Header, Footer, AdvantageItem, ProductItem, ButtonEffect],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  providers: [ProductService]
})
export class App implements OnInit {
  protected readonly title: string = 'Macaroons';
  public showPresent: boolean = true;
  public showLoader: boolean = false;
  public clearErrorMessagesAndStyles: boolean = true;
  public showConfirmationMessage: boolean = false;
  public productName: string = '';
  public phone: string = '';
  public name: string = '';
  public advantagesList: Advantage[] = [
    {
      title: "Лучшие продукты",
      text: "Мы честно готовим макаруны только из натуральных и качественных продуктов. Мы не используем консерванты, ароматизаторы и красители."
    },
    {
      title: "Много вкусов",
      text: "Наша задача – предоставить вам широкое разнообразие вкусов. Вы удивитесь, но у нас более 70 вкусов пироженок."
    },
    {
      title: "Бисквитное тесто",
      text: "Все пирожные готовятся на бисквитном тесте с качественным сливочным маслом 82,5%. В составе нет маргарина и дрожжей!"
    },
    {
      title: "Честный продукт",
      text: "Вкус, качество и безопасность наших пирогов подтверждена декларацией о соответствии, которую мы получили 22.06.2016 г"
    },
  ];

  productsList: Product[] = [];

  constructor(private productService: ProductService,
              public cartService: CartService) {
  }

  ngOnInit() {
    this.productsList = this.productService.getProducts();
  }

  public submitOrder(): void {
    this.clearErrorMessagesAndStyles = true;
    let isValid: boolean = true;
    if (!this.productName) {
      isValid = false;
      this.clearErrorMessagesAndStyles = false;
    }
    if (!this.name) {
      isValid = false;
      this.clearErrorMessagesAndStyles = false;
    }
    if (!this.phone) {
      isValid = false;
      this.clearErrorMessagesAndStyles = false;
    }
    if (isValid) {
      const data = {
        product: this.productName,
        name: this.name,
        phone: this.phone,
      }
      this.showLoader = true;

      setTimeout(() => {
        this.showLoader = false;
        this.showConfirmationMessage = true;
        this.productName = '';
        this.name = '';
        this.phone = '';
      }, 3000)

      setTimeout(() => {
        this.showConfirmationMessage = false;
      }, 7000)
    }
  }

  public onOrderClick(product: Product): void {
    this.productName = product.name;
    this.cartService.addToCart(product.price);
    alert(this.productName + " добавлен в корзину!")
  }

}
