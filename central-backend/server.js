import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Main router logic handling button clicks from frontend dashboard
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    console.log(`📩 Received query from dashboard: "${message}"`);
    const lowerMessage = (message || "").toLowerCase();
    
    // Immediate clean UI data streams
    if (lowerMessage.includes('menu') || lowerMessage.includes('cafeteria')) {
        return res.json({ 
            reply: "🍔 Today's Cafeteria Menu:\n• Breakfast: Aloo Paratha & Curd\n• Lunch: Veg Thali, Dal Fry, Jeera Rice\n• Snacks: Samosa & Masala Chai\n• Dinner: Paneer Butter Masala with Roti." 
        });
    } 
    
    if (lowerMessage.includes('book') || lowerMessage.includes('c++') || lowerMessage.includes('library')) {
        return res.json({ 
            reply: "📚 Library Database Status:\n'Introduction to C++ by E. Balagurusamy' is AVAILABLE (3 copies remaining in Section-B)." 
        });
    }

    if (lowerMessage.includes('event') || lowerMessage.includes('hackathon') || lowerMessage.includes('fest')) {
        return res.json({ 
            reply: "📅 Upcoming Campus Events:\n• Smart India Hackathon internal rounds - June 20th\n• Annual Cultural Fest 'Cognizance' registrations opening next week!" 
        });
    }

    return res.json({ reply: "🔄 Connection stable. Choose an option from the sidebar to fetch records." });
});

// CRITICAL: This keeps the server running indefinitely waiting for frontend connections
const PORT = 5001;
app.listen(PORT, () => {
    console.log(`🚀 Unified Campus Router active on http://localhost:${PORT}`);
    console.log(`📌 Awaiting queries from frontend... (Do NOT close this terminal)`);
});