import { Pipe, PipeTransform } from '@angular/core';

const formats = {
  date: new Intl.DateTimeFormat('ar', { day: 'numeric', month: 'short', year: 'numeric' }),
  time: new Intl.DateTimeFormat('ar', { hour: 'numeric', minute: '2-digit' }),
};

/** {{ value | arDate }} or {{ value | arDate: 'time' }} */
@Pipe({ name: 'arDate' })
export class ArDatePipe implements PipeTransform {
  transform(value: number, style: keyof typeof formats = 'date'): string {
    return formats[style].format(value);
  }
}
