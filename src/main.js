import { createApp } from "vue";
import App from "./App.vue";
import "photoswipe/style.css";
import "../styles.css";

const mobileTouch = matchMedia("(hover: none) and (pointer: coarse)");

function preventMobilePageZoom(event) {
  if (mobileTouch.matches && event.cancelable) event.preventDefault();
}

// Safari's gesture events can zoom the viewport independently of touch-action.
document.addEventListener("gesturestart", preventMobilePageZoom, { passive: false });
document.addEventListener("gesturechange", preventMobilePageZoom, { passive: false });

createApp(App).mount("#app");
