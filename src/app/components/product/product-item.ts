import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Product} from '../../types/product.type';
import {ButtonEffect} from '../../directives/button-effect';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-product-item',
  imports: [ButtonEffect, CommonModule],
  templateUrl: './product-item.html',
  styleUrl: './product-item.scss',
})
export class ProductItem {
  @Input() product!: Product;
  @Output() onOrderClick: EventEmitter<Product> = new EventEmitter<Product>();

  constructor() {
  }

  onOrderProductClick(product: Product): void {
    this.onOrderClick.emit(product);
  }
}
