
import sequelize from "./sequelize.ts"
import { DataTypes } from "sequelize"

const course  = sequelize.define("courses", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    hours: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
} , {
    timestamps: true
})

export { 
    course 
}

