/******************************************************
 * Background Script (background.js)
 * ----------------------------------
 * This script runs in the background of the Chrome
 * extension (Manifest V1 service worker).
 * It handles privileged operations like:
 *  - Listening to extension lifecycle events
 *  - Receiving messages from content scripts
 *  - Accessing cookies
 *  - Making cross-origin network requests
 ******************************************************/

/**
 * Fired when the extension is installed or updated.
 * Useful for initialization and debugging.
 */
chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed");
});

/**
 * Message listener #1
 * -------------------
 * Handles requests related to cookie access.
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  // Check if the requested action is to fetch cookies
  if (request.action === "getAllCookies") {

    // Fetch all cookies associated with the provided URL
    chrome.cookies.getAll({ url: request.url }, (cookies) => {

      // Convert cookies array into a single cookie string
      // Format: name1=value1; name2=value2
      const cookieString = cookies
        .map(cookie => `${cookie.name}=${cookie.value}`)
        .join("; ");

      // Send the cookie string back to the sender
      sendResponse({ cookies: cookieString });
    });

    // Return true to indicate asynchronous response
    return true;
  }
});

/**
 * Message listener #2
 * -------------------
 * Handles external data fetching requests.
 * Background scripts can bypass CORS restrictions.
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  // Check if the requested action is to fetch external data
  if (request.action === "fetchData") {

    // Perform a network request to the given URL
    fetch(request.url)
      .then(response => response.text()) // Parse response as text
      .then(data => {
        // Send successful response back to sender
        sendResponse({
          success: true,
          data: data
        });
      })
      .catch(error => {
        // Send error information if fetch fails
        sendResponse({
          success: false,
          error: error.toString()
        });
      });

    // Return true to keep the message channel open
    return true;
  }
});
