import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    id: bigint;
    text: string;
    translation: string;
}
export interface Dua {
    id: bigint;
    reference: string;
    urduTranslation: string;
    arabicText: string;
}
export interface backendInterface {
    getDuas(): Promise<Array<Dua>>;
    getMessages(): Promise<Array<Message>>;
}
