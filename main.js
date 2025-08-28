// Select all buttons
const buttons = document.querySelectorAll('button');
const tester = document.querySelector('.tester')

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const bgColor = button.getAttribute('data-bg');
    const textColor = button.getAttribute('data-text');

        // Change tester div colors
        // tester.style.color = textColor;
        // tester.style.backgroundColor = bgColor;

    // Get the current active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      // Inject script into the page to change colors
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        func: (bg, text) => {
          document.body.style.backgroundColor = bg;
          document.body.style.color = text;

          // Optional: change all link colors for readability
          document.querySelectorAll('a').forEach(a => a.style.color = text);
        },
        args: [bgColor, textColor]
      });
    });
  });
});
