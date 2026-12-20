const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export class ApiError extends Error {
    public readonly status: number;

    constructor(message: string, status: number) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}

export async function request<T>(
    input: RequestInfo | URL,
    init?: RequestInit,
): Promise<T> {
    const response = await fetch(
        `${API_URL}${input.toString().replace(API_URL, "")}`,
        {
            credentials: "include",
            ...init,
            headers: { "Content-Type": "application/json", ...init?.headers },
        },
    );
    if (!response.ok) {
        const text = await response.text().catch(() => "");
        let message = text || `Request failed with status ${response.status}`;
        try {
            const body: unknown = JSON.parse(text);
            if (
                typeof body === "object" &&
                body !== null &&
                "message" in body &&
                typeof body.message === "string"
            ) {
                message = body.message;
            }
        } catch {
            // Keep the response text when it is not JSON.
        }
        throw new ApiError(message, response.status);
    }
    return response.json() as Promise<T>;
}