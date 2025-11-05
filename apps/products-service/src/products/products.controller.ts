/* eslint-disable @typescript-eslint/require-await */
import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
  @MessagePattern('get_product')
  getProduct(id: number) {
    return { id, name: 'laptop', price: 200 };
  }
  @EventPattern('order.created')
  async updateStock(order: { id: number; productId: number }) {
    console.log('checking stock for the product:', order.productId);
    console.log('stock updated');
  }
}
