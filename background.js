// 1. Create the context menu item when the extension is installed
browser.runtime.onInstalled.addListener(() => {
  browser.contextMenus.create({
    id: "check-archive",
    title: "Check Archive.ph",
    contexts: ["link"]
  });
});

// 2. Listen for clicks on the context menu item
browser.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "check-archive") {
    
    // Get the URL of the link that was clicked
    const targetLink = info.linkUrl;

    // Construct the Archive.ph URL
    // Note: We are appending the raw URL as per your request format.
    // Example: https://archive.ph/https://www.google.com
    const archiveUrl = `https://archive.ph/${targetLink}`;

    // Open the new URL in a new tab immediately next to the current one
    browser.tabs.create({
      url: archiveUrl,
      active: true,
      index: tab.index + 1
    });
  }
});
