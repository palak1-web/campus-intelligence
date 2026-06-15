import os
from fastmcp import FastMCP

# FastMCP Instance banayein
mcp = FastMCP("Cafeteria API Server")

@mcp.tool()
def check_todays_menu(day: str) -> str:
    """
    Exposes a tool to check the campus cafeteria menu dynamically for a specific day.
    Args:
        day (str): Weekday name like 'Monday', 'Tuesday', etc.
    """
    # Mock data parse framework (Yeh system directly aapki PDF file read karega baad mein)
    menu_data = {
        "monday": "Breakfast: Poha & Tea | Lunch: Rajma Chawal & Raita | Dinner: Aloo Gobi & Roti",
        "tuesday": "Breakfast: Idli Sambar | Lunch: Chole Bhature | Dinner: Paneer Kadhai & Naan",
        "wednesday": "Breakfast: Bread Butter | Lunch: Kadhi Chawal | Dinner: Mix Veg & Paratha",
        "thursday": "Breakfast: Uttapam | Lunch: Dal Makhani & Jeera Rice | Dinner: Egg Curry / Malai Kofta",
        "friday": "Breakfast: Puri Sabji | Lunch: Veg Biryani | Dinner: Chana Masala",
        "saturday": "Breakfast: Aloo Paratha | Lunch: Khichdi & Papad | Dinner: Special Veg Thali",
        "sunday": "Breakfast: White Sauce Pasta | Lunch: Shahi Paneer & Pulao | Dinner: Pav Bhaji"
    }
    
    query_day = day.strip().lower()
    return menu_data.get(query_day, f"Sorry, no menu found for '{day}'. Please check the day spelling.")

if __name__ == "__main__":
    mcp.run()