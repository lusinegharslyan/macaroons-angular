import {Injectable} from '@angular/core';
import {Product} from '../types/product.type';

@Injectable()
export class ProductService {

  constructor() {
  }

  public getProducts(): Product[] {
    return [
      {
        imageName: "product-1.png",
        name: "Макарун с малиной",
        quantity: 1,
        price: 1.70,
      },
      {
        imageName: "product-2.png",
        name: "Макарун с манго",
        quantity: 1,
        price: 1.70,
      },
      {
        imageName: "product-3.png",
        name: "Пирог с ванилью",
        quantity: 1,
        price: 1.70,
      },
      {
        imageName: "product-4.png",
        name: "Пирог с фисташками",
        quantity: 1,
        price: 1.70,
      },
    ]
  }
}
