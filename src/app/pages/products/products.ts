import { ChangeDetectorRef, Component } from '@angular/core';
import { Cards } from '../../ui/cards/cards';
import { Api } from '../../api';


@Component({
  selector: 'app-products',
  standalone: true,
  imports: [Cards,],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  products: any;
  constructor(private api: Api, private cdr: ChangeDetectorRef) { }
  ngOnInit() {
    this.api.getAllProducts().subscribe((res: any) => {
      this.products = res;
      this.cdr.detectChanges();
    });
  }
}