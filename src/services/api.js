const BASE_URL = 'http://127.0.0.1:8000'; // Adjust if your port/root is different

export const weatherAgentApi = {

    // 1. GET /weather/{city}
    getWeatherByCity: async (city) => {
        const response = await fetch(`${BASE_URL}/weather/${city}`);
        if (!response.ok) throw new Error(`Weather API Error: ${response.status}`);
        return await response.json();
    },

    // 2. POST /chat
    sendMessage: async (chatPayload) => {
        // chatPayload likely needs to be an object like { message: "...", session_id: "..." }
        const response = await fetch(`${BASE_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(chatPayload),
        });
        if (!response.ok) throw new Error(`Chat API Error: ${response.status}`);
        return await response.json();
    },

    // 3. GET /history/{session_id}
    getChatHistory: async (sessionId) => {
        const response = await fetch(`${BASE_URL}/history/${sessionId}`);
        if (!response.ok) throw new Error(`History API Error: ${response.status}`);
        return await response.json();
    },

    getAllSessions: async () => {
        const response = await fetch(`${BASE_URL}/sessions`);
        if (!response.ok) throw new Error(`Sessions API Error: ${response.status}`);
        return await response.json();
    },

    deleteSession: async (sessionId) => {
        const response = await fetch(`http://127.0.0.1:8000/sessions/${sessionId}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error("Failed to delete session");
        return await response.json();
    }
};