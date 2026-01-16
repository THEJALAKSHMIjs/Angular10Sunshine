import { Component, inject, OnDestroy } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductService } from '../product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule , RouterModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnDestroy{
  productId: number | null = null;
  private sub: Subscription;

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product: { id: number; name: string; price: number; description: string } | undefined;

  constructor(){
      this.sub = this.route.paramMap.subscribe(params=>{
        this.productId = Number(params.get('id'));
        this.product = this.productService.getProductById(this.productId);
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

}
