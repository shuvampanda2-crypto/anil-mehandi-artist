import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BookingInquiry {
    id: bigint;
    service: string;
    date: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
    lastName: string;
    firstName: string;
}
export interface backendInterface {
    getInquiries(): Promise<Array<BookingInquiry>>;
    submitInquiry(firstName: string, lastName: string, email: string, phone: string, service: string, date: string, message: string): Promise<bigint>;
}
