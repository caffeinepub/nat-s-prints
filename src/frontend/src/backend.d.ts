import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ProductInput {
    id: bigint;
    name: string;
    description: string;
    price: bigint;
}
export interface Order {
    id: bigint;
    totalAmount: bigint;
    buyerPrincipal: Principal;
    shippingAddress: string;
    products: Array<ProductInput>;
}
export interface UserProfile {
    name: string;
    email: string;
    shippingAddress: string;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    price: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProductAdmin(name: string, description: string, price: bigint): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    claimOwnerAdmin(): Promise<void>;
    createOrder(productsInput: Array<ProductInput>, shippingAddress: string, totalAmount: bigint): Promise<bigint>;
    deleteProductAdmin(id: bigint): Promise<void>;
    getAllOrders(): Promise<Array<Order>>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getOrder(id: bigint): Promise<Order>;
    getProduct(id: bigint): Promise<Product>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isCallerOwner(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateProductAdmin(id: bigint, name: string, description: string, price: bigint): Promise<void>;
}
