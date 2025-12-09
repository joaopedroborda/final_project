import { GearsLoan } from '@/domain/gears-loan/gears-loan-model'

export interface GearsLoanRepository {
    create(data: GearsLoan): Promise<GearsLoan>
    // ! find_student, find_gears, student_id e gears_id estão em snake_case, o padrão do projeto é camelCase (findStudent, findGears, studentId, gearsId)
    // ! Os nomes estão muito genericos, seria interessante algo mais específico como findByStudentId e findByGearsId
    find_student(student_id: string): Promise<GearsLoan | null>
    find_gears(gears_id: string): Promise<GearsLoan | null>
    delete(id: string): Promise<GearsLoan>
    list(): Promise<GearsLoan[]>
}