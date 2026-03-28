import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Game {
    low: Specs;
    high: Specs;
    name: string;
    category: Variant_A_AA_AAA;
    medium: Specs;
}
export interface Specs {
    cpu: string;
    gpu: string;
    ram: bigint;
    storage: bigint;
}
export enum Tier {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum Variant_A_AA_AAA {
    A = "A",
    AA = "AA",
    AAA = "AAA"
}
export interface backendInterface {
    addGame(name: string, category: Variant_A_AA_AAA, low: Specs, medium: Specs, high: Specs): Promise<void>;
    checkCompatibility(ram: bigint, storage: bigint): Promise<Array<[Game, Tier | null]>>;
    getAllGames(): Promise<Array<Game>>;
    searchGames(searchQuery: string): Promise<Array<Game>>;
}
