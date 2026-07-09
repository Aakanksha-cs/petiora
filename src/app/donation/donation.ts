import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-donation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './donation.html',
  styleUrls: ['./donation.css']
})
export class DonationComponent {

  donationAmount: number | null = null;
  donated = false;
  processing = false;
  showHearts = false;
  successTxId = '';

  presetAmounts = [100, 250, 500, 1000];

  selectAmount(amount: number) {
    this.donationAmount = amount;
  }

  onCustomAmountInput(event: any) {
    this.donationAmount = Number(event.target.value);
  }

  donateNow() {
    if (!this.donationAmount || this.processing) return;

    this.processing = true;
    setTimeout(() => {
      this.processing = false;
      this.donated = true;

      this.showHearts = true;
      setTimeout(() => this.showHearts = false, 2000);

      this.successTxId = 'TXN' + Math.floor(Math.random() * 900000 + 100000);
    }, 1500);
  }

  reset() {
    this.donated = false;
    this.donationAmount = null;
    this.successTxId = '';
  }
}
