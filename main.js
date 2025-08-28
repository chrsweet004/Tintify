const presetButtons = document.querySelectorAll('.color-option');
const bgPicker = document.querySelector('.bgColorPicker');
const textPicker = document.querySelector('.textColorPicker');
const applyButton = document.querySelector('.apply-btn');
const resetBtn = document.querySelector('.reset-btn');

// Preset buttons
presetButtons.forEach(button => {
  button.addEventListener('click', () => {
    const bg = button.getAttribute('data-bg');
    const text = button.getAttribute('data-text');

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        func: (bg, text) => {
          document.body.style.backgroundColor = bg;
          document.body.style.color = text;
        document.querySelectorAll('a, li, p, span, small').forEach(el => el.style.color = text);
        },
        args: [bg, text]
      });
    });
  });
});

// Apply button
applyButton.addEventListener('click', () => {
  const bg = bgPicker.value;
  const text = textPicker.value;

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: (bg, text) => {
        document.body.style.backgroundColor = bg;
        document.body.style.color = text;
        document.querySelectorAll('a, li, p, span, small').forEach(el => el.style.color = text);
      },
      args: [bg, text]
    });
  });
});

// Reset button
resetBtn.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: () => {
        document.body.style.backgroundColor = '';
        document.body.style.color = '';
        document.querySelectorAll('a, li, p, span, small').forEach(el => el.style.color = '');
        }
    });
  });
});
