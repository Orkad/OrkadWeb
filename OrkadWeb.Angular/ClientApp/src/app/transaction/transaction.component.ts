import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import moment from 'moment';
import { Moment } from 'moment';

@Component({
    selector: 'app-transaction',
    templateUrl: './transaction.component.html',
    styleUrls: ['./transaction.component.scss'],
    standalone: false
})
export class TransactionComponent {
  currentMonth = moment();
  month = new FormControl<Moment>(moment(), { nonNullable: true });
}
