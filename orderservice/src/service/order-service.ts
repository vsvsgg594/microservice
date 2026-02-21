import { Order,OrderStatus } from "../models/order-model"
import { getProduct, updateProduct } from "../utils/external-apis";;
export class OrderService{
    static async createOrder(userId: string,itemsInput: { productId: string, quantity: number }[], shippingAddress?: string){
        try{

            const items = [];
            let total = 0;
            for(const item of itemsInput){
                const product = await getProduct(item.productId);
                if(!product){
                    return {success:false,message:`Product ${item.productId} not found`};
                }
                if(product.stock<item.quantity){
                    return {success:false,message:`Insufficient stock for ${product.name}`};
                }
                items.push({
                    productId: item.productId,
                    name: product.name,
                    price: product.price,
                    quantity: item.quantity

                })
                total += product.price * item.quantity;


            }
            const orders=await Order.create({
                userId,
                items,
                total,
                shippingAddress,
                status: OrderStatus.PENDING
            })
            for(const item of itemsInput){
                const product = await getProduct(item.productId);
                const newStock=product.stock-item.quantity;
                if(newStock<0){
                    return {success:false,message:`Insufficient stock while finalizing ${item.productId}`}
                }
                await updateProduct(item.productId, { stock: newStock });
            }
            orders.status = OrderStatus.CONFIRMED;
            await orders.save();
            return {success:true,orders};


        }catch(err: any){
            throw new Error(err);
              
        }

        
    }
    static async getUserOrders(userId: string){
        try{
            return await Order.find({ userId }).sort({ createdAt: -1 });

        }catch(err:any){
            throw new Error(err);
            
        }
    }
    
    static async getOrderById(id: string) {
    return await Order.findById(id);
    }
    static async updateOrderStatus(orderId: string, status: OrderStatus) {
    const order = await Order.findById(orderId);
    if (!order) throw new Error("Order not found");
    order.status = status;
    await order.save();
    return order;
  }
  
}