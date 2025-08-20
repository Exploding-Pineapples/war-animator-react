// warAnimatorApi.ts
export class WarAnimatorAPI {
    private baseUrl: string;
    private token: string | null;

    constructor(baseUrl = "https://api.waranimator.com") {
        this.baseUrl = baseUrl;
        this.token = null;
    }

    private async request(path: string, options: RequestInit = {}) {
        const headers = new Headers(options.headers);
        if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
        if (this.token) headers.set("Authorization", `Bearer ${this.token}`);

        const res = await fetch(`${this.baseUrl}${path}`, { ...options, headers });

        if (!res.ok) {
            let errorMessage = `${res.status} ${res.statusText}`;
            try {
                const data = await res.json();
                if (data?.error) errorMessage = data.error;
            } catch {}
            throw new Error(errorMessage);
        }

        return res.json();
    }

    /** Login and store token */
    async login(username: string, password: string) {
        const data = await this.request("/login", {
            method: "POST",
            body: JSON.stringify({ username, password }),
        });
        this.token = data.token;
        return data;
    }

    /** Register and store token */
    async register(username: string, password: string) {
        const data = await this.request("/register", {
            method: "POST",
            body: JSON.stringify({ username, password }),
        });
        this.token = data.token;
        return data;
    }

    /** Get user's animations (requires login) */
    async getMyAnimations() {
        return this.request("/animations");
    }

    /** Get public animations (no login required) */
    async getPublicAnimations() {
        return this.request("/animations/public");
    }
}
