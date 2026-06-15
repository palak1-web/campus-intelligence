import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Root route to avoid "Cannot GET /" error on browser
app.get('/', (req, res) => {
    res.send('🎉 Campus Intelligence Backend is running smoothly!');
});

// Main router logic handling button clicks from frontend dashboard
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    console.log(`📩 Received query from dashboard: "${message}"`);
    const lowerMessage = (message || "").toLowerCase();

    // Immediate clean UI data streams
    if (lowerMessage.includes('menu') || lowerMessage.includes('cafeteria')) {
        return res.json({
            reply: "🍔 Today's Cafeteria Menu:\nBreakfast: Aloo Paratha"
        });
    }

    if (lowerMessage.includes('book') || lowerMessage.includes('c++')) {
        return res.json({
            reply: "📚 Library Database Status:\nIntroduction to C++ by E. Balagurusamy"
        });
    }

    if (lowerMessage.includes('event') || lowerMessage.includes('hackathon')) {
        return res.json({
            reply: "📅 Upcoming Campus Events:\nSmart India Hackathon internal round"
        });
    }

    return res.json({ reply: "🛰️ Connection stable. Choose an option from the sidebar." });
});

// CRITICAL: This keeps the server running indefinitely waiting for frontend requests
const PORT = 5001;
app.listen(PORT, () => {
    console.log(`🚀 Unified Campus Router active on http://localhost:${PORT}`);
    console.log('🌸 Awaiting queries from frontend... (Do NOT close this terminal)');
});