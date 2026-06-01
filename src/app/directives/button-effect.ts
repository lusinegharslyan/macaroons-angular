import {Directive, ElementRef, HostListener, Input} from '@angular/core';

@Directive({
  selector: '[appButtonEffect]'
})
export class ButtonEffect {
  @Input() appButtonEffectDefaultBgImage: string = "var(--bg-button)";
  @Input() appButtonEffectHoverBgImage: string = "var(--bg-button-hover)";

  constructor(private el: ElementRef) {
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.changeBgImage(this.appButtonEffectHoverBgImage);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.changeBgImage(this.appButtonEffectDefaultBgImage);
  }

  changeBgImage(bgImage: string): void {
    this.el.nativeElement.style.backgroundImage = bgImage;
  }
}




