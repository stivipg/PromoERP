const API_BASE_URL = "http://localhost:8000/api"

export const authAPI = {
    login: async (email: string, password: string) => {
        // Spremanje za FormData jer koristimo OAuth2 ulaz u FastAPI
        const formData = new URLSearchParams();
        formData.append("username", email);
        formData.append("password", password);

        const res = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: formData.toString()
        });

        if (!res.ok) {
            const error = await res.json();
            throw new Error(error.detail || "Neuspjela prijava");
        }

        return res.json(); // {access_token, token_type, user: {}}
    },

    registerUser: async (email: string, role: string, password: string, token: string) => {
        const res = await fetch(`${API_BASE_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                email,
                role,
                password
            })
        });

        if (!res.ok) {
            const error = await res.json();
            throw new Error(error.detail || "Greška pri kreiranju naloga.");
        }

        return res.json();
    }
}
