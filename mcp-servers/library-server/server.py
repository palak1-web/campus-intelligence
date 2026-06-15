from fastmcp import FastMCP

# Library Server Instance
mcp = FastMCP("Library API Server")

@mcp.tool()
def verify_book_availability(book_title: str) -> str:
    """
    Queries the legacy campus library portal to verify if a book is available or currently issued.
    Args:
        book_title (str): Name or topic of the book.
    """
    # Simulated Library Books database
    library_catalog = {
        "introduction to electrodynamics": "Available (Rack 4, Shelf B)",
        "higher engineering mathematics": "Issued (Expected return: 18-June)",
        "data structures and algorithms in c++": "Available (Rack 1, Shelf A)",
        "signals and systems": "Available (Rack 3, Shelf C)"
    }
    
    clean_title = book_title.strip().lower()
    
    # Simple search mismatch handler
    for title, status in library_catalog.items():
        if clean_title in title:
            return f"Book: '{title.title()}' Status: {status}"
            
    return f"Book '{book_title}' is not found in the current campus library catalog inventory."

if __name__ == "__main__":
    mcp.run()