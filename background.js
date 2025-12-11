// This function extracts the video ID from different YouTube URL formats
function extractVideoId(urlString) {
    try {
        const url = new URL(urlString);
        
        // Handle youtu.be short links: https://youtu.be/ABC123
        if (url.hostname.includes('youtu.be')) {
            // Get the pathname (e.g., "/ABC123") and remove the leading "/"
            const videoId = url.pathname.substring(1);
            return videoId;
        }
        
        // Handle regular YouTube URLs: https://youtube.com/watch?v=ABC123
        // Use URLSearchParams to get the 'v' parameter
        const videoId = url.searchParams.get('v');
        return videoId;
    } catch (error) {
        console.error('Error extracting video ID:', error);
        return null;
    }
}

// This function transforms a YouTube URL into a SkipVids URL
function transformToSkipVids(youtubeUrl) {
    const videoId = extractVideoId(youtubeUrl);
    
    if (!videoId) {
        return null; // Can't extract video ID, can't redirect
    }
    
    // Build the SkipVids URL: http://skipvids.com/?v=VIDEO_ID&gl=GB
    return `http://skipvids.com/?v=${videoId}`;
}

// Listen for navigation and redirect programmatically
// This intercepts YouTube URLs and redirects them to SkipVids
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    // Only act when the page has finished loading
    if (changeInfo.status === 'loading' && tab.url) {
        const url = tab.url;
        
        
        //console.log(url)
        
        // Check if it's a YouTube URL
        if (url === "youtube.com" || url == "https://www.youtube.com/"){
            const skipVidsUrl = "https://skipvids.com/myplaylist?plid=watch-later";
            chrome.tabs.update(tabId, {url: skipVidsUrl});
        }
        else if (url.includes('youtube.com') || url.includes('youtu.be')) {
            const skipVidsUrl = transformToSkipVids(url);
            
            if (skipVidsUrl && skipVidsUrl !== url) {
                // Redirect to SkipVids
                chrome.tabs.update(tabId, { url: skipVidsUrl });
            }
        }
    }
});

