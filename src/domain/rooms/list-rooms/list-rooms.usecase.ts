import { RoomsRepository } from '@/repositories/interfaces/rooms-repository'
import { Room } from '@/domain/rooms/rooms-model'

export class ListRoomsUsecase {
  constructor(private readonly roomsRepository: RoomsRepository) {}

  // ! Faltou utilização do tratamento de erros com Either (left, right)
  async execute(): Promise<Room[]> {
    return this.roomsRepository.list()
  }
}