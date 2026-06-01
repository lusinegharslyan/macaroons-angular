import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'textLength'
})
export class TextLengthPipe implements PipeTransform {

  transform(value: string): string {

    if (value.length > 95) {
      return value.slice(0, 95) + '...';
    }
    return value;
  }

}
