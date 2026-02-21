import Product from "../model/product-model";
import {generateUUID} from "../utils/fn/generate-uuid";

class ProductService{
    static async createProduct(payload:any){
       try{
        const {name,price,description,stock}=payload;
        if(!name||!price){
        return {success:false,message:"name and price are required"};
       }
       const product=await Product.create({
        id:generateUUID(),
        name,
        price,
        description,
        stock

       })
       return product;
       }catch(error:any){
        console.log("error",error);
        throw new Error("faield to create prodcut")

       }

    }
    static async getAllProduct(id:string){
       try{
         if(!id){
            return {success:false, message:"Id is requried"};
        }
        const productData= await Product.findById(id);
        return productData;

       }catch(error:any){
        throw new Error('failed to get product')

       }

    }
    static async getProduct(){
        try{
            const data=await Product.find();
            return data;

        }catch(error){
            throw new Error("eeor")

        }
    }
    static async deleteProdcut(id:string){
        try{
            if(!id){
                return {success:false, message:"Id is requrired"};
            }
            return await Product.findByIdAndDelete(id);

        }catch(error:any){
            throw new Error("failed to delete error")

        }
    }
}

export default ProductService;