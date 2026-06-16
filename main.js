/* ==========================================================================
   Core Variables & Constants
   ========================================================================== */
const customName = document.getElementById('customname');
const randomize = document.querySelector('.randomize');
const storyDisplay = document.getElementById('story-display');
const storyPanel = document.getElementById('story-panel');

// Interactive Enhancement Elements
const surpriseNameBtn = document.getElementById('surprise-name-btn');
const copyBtn = document.getElementById('copy-btn');
const copyText = document.getElementById('copy-text');
const clearBtn = document.getElementById('clear-btn');
const ukRadio = document.getElementById('uk');

// Story templates and lists
const storyText = 'It was 94 fahrenheit outside, so :insertx: went for a walk. When they got to :inserty:, they stared in horror for a few moments, then :insertz:. Bob saw the whole thing, but was not surprised — :insertx: weighs 300 pounds, and it was a hot day.';

const insertX = ['Willy the Goblin', 'Big Daddy', 'Father Christmas'];
const insertY = ['the soup kitchen', 'Disneyland', 'the White House'];
const insertZ = ['spontaneously combusted', 'melted into a puddle on the sidewalk', 'turned into a slug and crawled away'];

// Surprise name generator pool
const surpriseNames = [
  'Sherlock Holmes',
  'SpongeBob',
  'Captain Jack Sparrow',
  'Princess Peach',
  'Gandalf the Grey',
  'Darth Vader',
  'Baby Yoda',
  'Pikachu',
  'Harry Potter',
  'The Mad Hatter'
];

/* ==========================================================================
   Helper Functions
   ========================================================================== */

/**
 * Returns a random element from the provided array.
 * @param {Array} array 
 * @returns {*}
 */
function randomValueFromArray(array) {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}

/**
 * Sanitizes HTML input to prevent XSS.
 * @param {string} string 
 * @returns {string}
 */
function escapeHtml(string) {
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/* ==========================================================================
   Core Event Handlers
   ========================================================================== */

function generateStory() {
  let newStory = storyText;

  // Select random elements
  const xItem = randomValueFromArray(insertX);
  const yItem = randomValueFromArray(insertY);
  const zItem = randomValueFromArray(insertZ);

  // Wrap random items in stylish highlighting spans
  const xSpan = `<span class="hl-x">${xItem}</span>`;
  const ySpan = `<span class="hl-y">${yItem}</span>`;
  const zSpan = `<span class="hl-z">${zItem}</span>`;

  // Replace placeholders
  newStory = newStory.replaceAll(':insertx:', xSpan);
  newStory = newStory.replaceAll(':inserty:', ySpan);
  newStory = newStory.replaceAll(':insertz:', zSpan);

  // Handle custom name input (and escape it)
  if (customName.value.trim() !== '') {
    const rawName = customName.value.trim();
    const sanitizedName = escapeHtml(rawName);
    const nameSpan = `<span class="hl-name">${sanitizedName}</span>`;
    newStory = newStory.replaceAll('Bob', nameSpan);
  } else {
    // If empty, keep "Bob" but style it nicely
    const nameSpan = `<span class="hl-name">Bob</span>`;
    newStory = newStory.replaceAll('Bob', nameSpan);
  }

  // Handle regional unit systems (US vs UK)
  if (ukRadio.checked) {
    // Convert 300 pounds to stone (1 stone = 14 pounds)
    const weightVal = Math.round(300 / 14);
    const weightSpan = `<span class="hl-val">${weightVal} stone</span>`;

    // Convert 94 fahrenheit to centigrade (Celsius)
    const tempVal = Math.round((94 - 32) * 5 / 9);
    const tempSpan = `<span class="hl-val">${tempVal} centigrade</span>`;

    // Replace default values in the story
    newStory = newStory.replaceAll('94 fahrenheit', tempSpan);
    newStory = newStory.replaceAll('300 pounds', weightSpan);
  } else {
    // Under US, format default values with style wrappers
    const weightSpan = `<span class="hl-val">300 pounds</span>`;
    const tempSpan = `<span class="hl-val">94 fahrenheit</span>`;

    newStory = newStory.replaceAll('94 fahrenheit', tempSpan);
    newStory = newStory.replaceAll('300 pounds', weightSpan);
  }

  // Display story and trigger reveal animation
  storyDisplay.innerHTML = newStory;
  storyPanel.classList.remove('hidden');
  storyPanel.classList.add('reveal');

  // Scroll smoothly to the story output
  storyPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Surprise Name Click Handler
 */
function fillSurpriseName() {
  const randomName = randomValueFromArray(surpriseNames);
  customName.value = randomName;
  
  // Highlight the field with a quick zoom focus
  customName.focus();
}

/**
 * Copy Story Clipboard Handler
 */
function copyStoryToClipboard() {
  const storyTextContent = storyDisplay.textContent;
  
  navigator.clipboard.writeText(storyTextContent)
    .then(() => {
      // Show success feedback state
      copyBtn.classList.add('btn-success');
      copyText.textContent = 'Copied!';
      copyBtn.querySelector('.btn-icon').textContent = '✅';

      // Reset to original state after 2 seconds
      setTimeout(() => {
        copyBtn.classList.remove('btn-success');
        copyText.textContent = 'Copy';
        copyBtn.querySelector('.btn-icon').textContent = '📋';
      }, 2000);
    })
    .catch(err => {
      console.error('Failed to copy text: ', err);
    });
}

/**
 * Reset App State Handler
 */
function resetForm() {
  customName.value = '';
  document.getElementById('us').checked = true;
  
  // Hide the story panel
  storyPanel.classList.remove('reveal');
  storyPanel.classList.add('hidden');
  
  // Clean content
  storyDisplay.innerHTML = '';
  
  // Focus back to input
  customName.focus();
}

/* ==========================================================================
   Initialization & Event Listeners
   ========================================================================= */
randomize.addEventListener('click', generateStory);
surpriseNameBtn.addEventListener('click', fillSurpriseName);
copyBtn.addEventListener('click', copyStoryToClipboard);
clearBtn.addEventListener('click', resetForm);

// Add event listener to trigger generation when pressing Enter key in the text field
customName.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    generateStory();
  }
});
