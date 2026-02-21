import mongoose, { Document, Model, Schema } from "mongoose";

export interface IProduct extends Document {
  id: string;    
  name: string;
  price: number;
  description?: string;
  stock: number;
}

const productSchema: Schema<IProduct> = new Schema(
  {

    id: { type: String, required: true, unique: true },

    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    stock: { type: Number, default: 0 }
  },
  {
    timestamps: true,
    _id: false, 
    id: false  
  }
);

const Product: Model<IProduct> = mongoose.model<IProduct>("Product", productSchema);

export default Product;
