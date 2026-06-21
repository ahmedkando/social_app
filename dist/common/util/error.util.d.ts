export declare class NotFoundException extends Error {
    constructor(message: string);
}
export declare class UnAuthorizedException extends Error {
    constructor(message: string);
}
export declare class ConflictException extends Error {
    constructor(message: string);
}
export declare class BadRequestException extends Error {
    details: Record<string, string>[];
    constructor(message: string, details: Record<string, string>[]);
}
//# sourceMappingURL=error.util.d.ts.map