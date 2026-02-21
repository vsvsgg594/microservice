import ProductService from "../services/product-service";
import{Request,Response} from "express";

export class ProductController{
    static async createProduct(req: Request, res: Response){
        try{
            const product= await ProductService.createProduct(req.body);
            return res.status(201).json({message:"product created successfully", product});

        }catch(error:any){
            return res.status(401).json({message:"failed to create product",error})

        }
    }
    static async getAllProduct(req:Request, res:Response){
        try{
            const id=req.query.id as string;
            const data=await ProductService.getAllProduct(id);
            if(!data){
                return res.status(404).json({message:"product not found"});
            }
            return res.status(200).json({message:"data is",data})

        }catch(error:any){

        }
    }
    static async deleteProdcut(req:Request,res:Response){
        try{
            const id=req.params.id;
            const data=await ProductService.deleteProdcut(id);
            return res.status(200).json({message:"delete successfully",data})

        }catch(error:any){
            return res.status(501).json({message:"failed to delete",error})

        }
    }
    static async getProduct(req:Request,res:Response){
        try{
            const data= await ProductService.getProduct();
            return res.status(200).json({message:'data',data});

        }catch(error){
            return res.status(501).json({message:"faieled"})

        }
    }
}
