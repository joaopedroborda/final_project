import { RoomBooking } from '@/domain/room-booking/room-booking-model'

export interface RoomBookingsRepository {
    create(data: RoomBooking): Promise<RoomBooking>
    find(id: string): Promise<RoomBooking | null>
    update(id: string, data: Partial<RoomBooking>): Promise<RoomBooking>
    delete(id: string): Promise<RoomBooking>
    list(): Promise<RoomBooking[]>
    // ! room_id está em snake_case, o padrão do projeto é camelCase (roomId)
    findByRoom(room_id: string): Promise<RoomBooking[]>
}