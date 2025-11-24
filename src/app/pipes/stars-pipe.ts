import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stars'
})
export class StarsPipe implements PipeTransform {

 transform(value: number): string {
    const filled = '★'.repeat(value);
    const empty = '☆'.repeat(5 - value);
    return filled + empty;
  }

}
