from fastmcp import FastMCP

# Events Server Instance banayein
mcp = FastMCP("Events API Server")

@mcp.tool()
def get_upcoming_events() -> str:
    """
    Fetches a list of all scheduled campus events, technical fests, workshops, and sports meets.
    """
    # Simulated Campus Calendar Events Database
    events_calendar = [
        {"name": "Cognizance (Tech Fest)", "date": "October 15-17, 2026", "location": "Main Auditorium", "status": "Registration Open"},
        {"name": "AI & Data Science Workshop", "date": "June 25, 2026", "location": "LHC-201", "status": "Seats Filling Fast"},
        {"name": "Inter-College Cricket Tournament", "date": "November 05, 2026", "location": "Main Sports Ground", "status": "Trials Ongoing"},
        {"name": "Cultural Night & Freshers Welcome", "date": "September 10, 2026", "location": "Convocation Hall", "status": "Scheduled"}
    ]
    
    # Text formatting taaki LLM ko clean string response mile
    response_text = "Upcoming Campus Events Schedule:\n"
    for event in events_calendar:
        response_text += f"- **{event['name']}**\n  Date: {event['date']}\n  Venue: {event['location']}\n  Status: {event['status']}\n\n"
        
    return response_text

if __name__ == "__main__":
    mcp.run()