/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller, Inject } from '@nestjs/common';
import { ClientProxy, MessagePattern } from '@nestjs/microservices';
import { MICROSERVICES } from 'src/constant';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(MICROSERVICES.PRODUCT_REDIS_CLIENT)
    private productRedisClient: ClientProxy,
  ) {}
  @MessagePattern('create_order')
  createOrder(order: any) {
    console.log({ message: 'order recieved on the order microservice', order });
    this.productRedisClient.emit('order.created', order);
    return { message: 'Order created', order };
  }
}
