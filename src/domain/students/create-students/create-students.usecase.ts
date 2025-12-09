import { randomUUID } from 'node:crypto'
import { ZodCustomError } from '@/core/errors/custom/zod-custom-error'
import { left, right, Either } from '@/core/errors/either'
import { StudentsRepository } from '@/repositories/interfaces/students-repository'
import { Student } from '../students-model'
import { CreateStudentSchema } from './create-students.schema'

type CreateStudentResult = Either<
ZodCustomError,
Student
>

// ! O nome da classe deveria ser CreateStudentUsecase (singular) para manter o padrão do projeto
export class CreateStudentUsecase {
	// ! Apenas classes iniciam com letra maiúscula, variáveis, atributos, metodos etc iniciam com letra minúscula (studentsRepository)
	constructor(
		private readonly StudentsRepository: StudentsRepository
	) { }

	async execute(payload: JSONObject): Promise<CreateStudentResult> {
		const parse = CreateStudentSchema.safeParse(payload)

		if(parse.error) {
			return left(
				new ZodCustomError(parse.error)
			)
		}

		const data = parse.data

		const studentData: Student = {
			... data,
			id: randomUUID(),
		}

		await this.StudentsRepository.create(studentData)

		return right(studentData)
	}
}