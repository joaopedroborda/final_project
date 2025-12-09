import { StudentsRepository } from '@/repositories/interfaces/students-repository'
import { Student } from '@/domain/students/students-model'

export class ListStudentsUsecase {
  constructor(private readonly studentsRepository: StudentsRepository) {}

  // ! Faltou utilização do tratamento de erros com Either (left, right)
  async execute(): Promise<Student[]> {
    return this.studentsRepository.list()
  }
}