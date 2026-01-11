import { course } from "./courses.ts"

interface ICourse {
    id?: number,
    name: string,
    hours: number,
    is_active?: boolean
}

async function addCourse( name: string, hours: number, is_active: boolean = true, id?:number ) {
    const data: ICourse = {id, name, hours, is_active}
    const res = await course.create({...data})
    console.log(`Added course with id ${res.dataValues.id}`)
}

async function getActiveCourses() {
    const res = await course.findAll({
        where: {
            is_active: true
        }
    })
    const activeCourses: ICourse[] = []
    res.forEach(course => {
        activeCourses.push(course.dataValues)
    });
    return activeCourses
}

export {
    addCourse,
    getActiveCourses
}

// destroy() //delete
