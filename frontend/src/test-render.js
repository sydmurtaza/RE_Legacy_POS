// Quick test to see if React is rendering
console.log('React test file loaded');
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('root');
  if (root) {
    console.log('Root element found:', root);
    if (root.innerHTML.trim() === '') {
      console.error('Root is empty - React app not rendering!');
    } else {
      console.log('Root has content:', root.innerHTML.substring(0, 100));
    }
  } else {
    console.error('Root element not found!');
  }
});
