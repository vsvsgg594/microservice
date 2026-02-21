import {Model,InferAttributes,InferCreationAttributes, DataTypes } from "sequelize";
import sequelize from "../database/sequialize";
import bcrypt from "bcrypt";

class User extends Model<InferAttributes<User>,InferCreationAttributes<User>>{
    declare userId:string;
    declare name:string;
    declare email:string;
    declare password:string;
    declare role:string;
    async validatePassword(password:string){
      return await bcrypt.compare(password,this.password);
    }
}

User.init(
    {
        userId: {
            type: DataTypes.STRING,
            allowNull: false,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: {
                    msg: "Email format is Invalid"
                },
                notNull: {
                    msg: "Email is required"
                }
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Password is required"
                },
            }
        },
        role:{
            type:DataTypes.ENUM("user","admin"),
            defaultValue:"user",
            allowNull:false
        }
    },
    {
        sequelize,
        tableName:"users",
        timestamps:true
    }
)

export default User;