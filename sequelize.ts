import { Sequelize } from "sequelize"
import { createConnection } from "mysql2/promise"
import { course } from "./courses.ts"

const sequelize = new Sequelize("courses_db", "appuser", "apppass", {
    dialect: "mysql",
    host: "localhost",
    port: 3306,
})

export async function createDbAndTables() {
    await syncDB()
    sequelize.authenticate().then(async () => {
        console.log("connect to db");
        await course.sync()    
        await sequelize.sync()
        console.log("tables are reddy");   
    }).catch(err => {
        console.log("err connect to db: " + err);
    })
}

async function syncDB() {
    try {
        const connection = await createConnection({
            host: "localhost",
            user: "appuser",
            password: "apppass"
        });
        const [data] = await connection.query('CREATE DATABASE IF NOT EXISTs courses_db')
        console.log("db connected");
    } catch (error) {
        console.log(error);
    }
}

export default sequelize
