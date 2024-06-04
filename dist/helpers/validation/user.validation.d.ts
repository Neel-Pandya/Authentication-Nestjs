import { z } from 'zod';
export declare const UserRegisterSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
    mobile: z.ZodEffects<z.ZodString, string, string>;
    gender: z.ZodEnum<["MALE", "FEMALE"]>;
}, "strip", z.ZodTypeAny, {
    name?: string;
    email?: string;
    password?: string;
    mobile?: string;
    gender?: "MALE" | "FEMALE";
}, {
    name?: string;
    email?: string;
    password?: string;
    mobile?: string;
    gender?: "MALE" | "FEMALE";
}>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email?: string;
    password?: string;
}, {
    email?: string;
    password?: string;
}>;
