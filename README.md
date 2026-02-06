# Research Paper Finder

A professional, modern, and fully responsive web application for searching and discovering academic research papers. Built with vanilla HTML, CSS, and JavaScript.

**Created by Swami Dayal**

## Features

### Core Functionality
- **Search Research Papers** by title, author, or keywords
- **Multiple API Sources**: Fetches papers from:
  - Semantic Scholar API (primary)
  - arXiv API (fallback)
- **Real-time Results**: Fast and efficient paper retrieval

### Advanced Features
- **Filter Options**:
  - Filter by publication year (2000 - current year)
  - Filter by author name
- **Sort Options**:
  - Sort by relevance (default)
  - Sort by latest publication year
- **Bookmark Papers**: Save papers to localStorage for later reference
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### User Interface
- Clean, academic-style design inspired by Google Scholar and Semantic Scholar
- Card-based layout for easy paper browsing
- Smooth animations and hover effects
- Loading skeletons for better UX
- Error handling and no-results messaging

## Project Structure

```
2305824swami/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # All styles and themes
├── js/
│   └── app.js         # Application logic and API integration
├── assets/            # Assets folder (for future use)
└── README.md          # This file
```

## How to Run

### Method 1: Using VS Code Live Server (Recommended)

1. **Install Live Server Extension** (if not already installed):
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server" by Ritwick Dey
   - Click Install

2. **Open the Project**:
   - Open VS Code
   - File → Open Folder → Select the `2305824swami` folder

3. **Launch the Application**:
   - Right-click on `index.html` in the file explorer
   - Select "Open with Live Server"
   - The application will open in your default browser (Google Chrome recommended)

### Method 2: Direct Browser Opening

1. **Open the Project**:
   - Navigate to the `2305824swami` folder
   - Double-click `index.html`
   - It will open in your default browser

**Note**: For best results, use Google Chrome. Some features may require a local server due to CORS policies when fetching from APIs.

### Method 3: Using Python HTTP Server (Alternative)

If you encounter CORS issues:

1. Open terminal/command prompt in the project folder
2. Run:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
3. Open browser and navigate to: `http://localhost:8000`

## Usage Guide

### Searching for Papers

1. Enter your search query in the search bar (title, author, or keywords)
2. Click the **Search** button or press Enter
3. Results will appear below with paper details

### Filtering Results

1. Click the **Filter** button
2. Select a year from the dropdown (optional)
3. Enter an author name (optional)
4. Click **Apply Filters**

### Sorting Results

1. Click the **Sort** button
2. Choose:
   - **Relevance**: Default order from API
   - **Latest**: Sort by publication year (newest first)

### Bookmarking Papers

1. Click the bookmark icon (📑) on any paper card
2. Bookmarked papers are saved to localStorage
3. Click again to remove bookmark

### Viewing PDFs

1. Click the PDF icon (📄) on paper cards that have PDF links
2. PDFs open in a new tab

### Dark Mode

- Click the moon/sun icon in the header to toggle dark mode
- Preference is saved to localStorage

## API Information

### Semantic Scholar API
- **Free**: No API key required
- **Rate Limit**: Reasonable limits for personal use
- **Documentation**: https://api.semanticscholar.org/

### arXiv API
- **Free**: No API key required
- **Rate Limit**: 1 request per 3 seconds recommended
- **Documentation**: https://arxiv.org/help/api

## Browser Compatibility

- ✅ Google Chrome (Recommended)
- ✅ Microsoft Edge
- ✅ Mozilla Firefox
- ✅ Safari
- ✅ Opera

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables, flexbox, grid
- **JavaScript (ES6+)**: Vanilla JS, async/await, Fetch API
- **Font Awesome**: Icons
- **Google Fonts**: Inter and Merriweather fonts

## Future Improvements

### Potential Enhancements

1. **Additional Features**:
   - Export search results to CSV/JSON
   - Share papers via URL
   - Citation export (BibTeX, APA, MLA)
   - Related papers suggestions
   - Author profile pages

2. **API Integrations**:
   - CrossRef API integration
   - PubMed API integration
   - Google Scholar scraping (with proper permissions)

3. **UI/UX Improvements**:
   - Advanced search modal
   - Search history
   - Saved searches
   - Paper comparison view
   - Reading list management

4. **Performance**:
   - Result caching
   - Infinite scroll
   - Virtual scrolling for large result sets
   - Service worker for offline support

5. **Accessibility**:
   - Enhanced keyboard navigation
   - Screen reader optimizations
   - ARIA labels improvements

## Troubleshooting

### CORS Errors
If you see CORS errors in the console:
- Use Live Server or a local HTTP server (Method 1 or 3)
- Some APIs may have CORS restrictions when accessed directly

### No Results Showing
- Check your internet connection
- Try a different search query
- APIs may be temporarily unavailable
- Check browser console for error messages

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure all files are in the correct folders
- Check that CSS file path is correct in HTML

## License

This project is created for educational and personal use.

## Credits

**Created by Swami Dayal**

APIs used:
- Semantic Scholar API
- arXiv API

Icons: Font Awesome
Fonts: Google Fonts (Inter, Merriweather)

---

**Enjoy searching for research papers!** 📚🔍
