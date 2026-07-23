const BASE_URL = 'http://127.0.0.1:8000'; 

export const weatherAgentApi = {


    getWeatherByCity: async (city) => {
        const response = await fetch(`${BASE_URL}/weather/${city}`);
        if (!response.ok) throw new Error(`Weather API Error: ${response.status}`);
        return await response.json();
    },

    
    sendMessage: async (chatPayload) => {
        
        const response = await fetch(`${BASE_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(chatPayload),
        });
        if (!response.ok) throw new Error(`Chat API Error: ${response.status}`);
        return await response.json();
    },

    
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