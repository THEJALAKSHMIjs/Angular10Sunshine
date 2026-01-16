import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-products-list',
  imports: [RouterModule],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss'
})
export class ProductsListComponent {

  private productService = inject(ProductService);

  products = this.productService.getAllProducts();

}
