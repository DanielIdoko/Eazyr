const getJobDescription = () => {
  return document.body.innerText.slice(0, 5000);
}

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.type === "GET_JOB_DESC") {
    sendResponse({ text: getJobDescription() });
  }
});