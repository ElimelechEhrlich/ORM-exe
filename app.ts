import { addCourse, getActiveCourses } from "./dal.ts";
import sequelize, { createDbAndTables } from "./sequelize.ts";

async function app() { 
    await createDbAndTables()
    await addCourse("SQL Basics", 20)
    await addCourse("Python Intro", 30)
    await addCourse("Legacy System", 10, false)
    const courses = await getActiveCourses()
    console.log("Active courses:");
    courses.forEach(course => {
        console.log(`${course.id}: ${course.name} (${course.hours} hours) active = ${course.is_active}`);
    }); 
    sequelize.close().then(async () => {
        console.log("closed connection");
        return
    }).catch(err => {
        console.log("err close connect: " + err);
        return
    })
}

app()