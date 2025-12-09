import { GearsLoan } from '@/domain/gears-loan/gears-loan-model'
import { database } from '@/infra/database'
import { GearsLoanRepository } from '../interfaces/gears-loan-repository'

export class SydbGearsLoanRepository implements GearsLoanRepository{

    async create(data: GearsLoan): Promise< GearsLoan > {
        database.ref(`gearsloan/${data.id}`).set(data)
        return { ...data }
    }

    // ! find_student, find_gears, student_id e gears_id estão em snake_case, o padrão do projeto é camelCase (findStudent, findGears, studentId, gearsId)
    // ! Os nomes estão muito genericos, seria interessante algo mais específico como findByStudentId e findByGearsId
    async find_student(student_id: string): Promise<GearsLoan | null> {
        return database.ref(`gearsloan/${student_id}`).val() as GearsLoan | null
    }

    async find_gears(gears_id: string): Promise<GearsLoan | null> {
        return database.ref(`gearsloan/${gears_id}`).val() as GearsLoan | null
    }

    async delete(id: string): Promise<GearsLoan> {
        const deletar = database.ref(`gearsloan/${id}`).delete().val() as GearsLoan
        return deletar
    }

    async list(): Promise<GearsLoan[]> {
        const gearsloanObj = database.ref('gearsloan').val() as Record<string, GearsLoan> | null
        if (!gearsloanObj) {
            return []
        }
        return Object.values(gearsloanObj)
    }
}