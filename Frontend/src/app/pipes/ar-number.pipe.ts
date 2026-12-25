import { Pipe, PipeTransform } from '@angular/core';

const formatter = new Intl.NumberFormat('ar-SA');

@Pipe({ name: 'arNumber' })
export class ArNumberPipe implements PipeTransform {
  transform(value: number): string {
    return formatter.format(value);
  }
}
