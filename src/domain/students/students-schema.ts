// ! O nome do arquivo deveria ser student-schema.ts (singular) para manter o padrão do projeto

import { z } from 'zod'


export const StudentSchema = z.object({
	id: z.string(),
	name: z.string(),
	// ! age deveria ser number ao invés de string
	age: z.string(),
    email: z.email(),
	
})

export type StudentSchema = z.infer<typeof StudentSchema>