/*
 * Animation catalogue: the single source of truth.
 *
 * Each entry's `css` is a template. The gallery fills in the tokens below, injects the result into the page
 * to run the live demo, and shows exactly the same string as the code you copy. What you see is what you paste.
 *
 *   {{duration}}  e.g. 1s            {{easing}}  e.g. cubic-bezier(0.4, 0, 0.2, 1)
 *   {{color}}     e.g. #3b6cff      {{color2}}  an analogous colour (hue shifted)
 *   {{rgb}}       e.g. 59, 108, 255 (for rgba(...) with your own alpha)
 *
 * Class names and keyframes are prefixed with "am-" so they do not collide with Bootstrap's .fade
 * or your own .pulse when pasted into a real project.
 */
(function () {
  'use strict';

  /** Easing presets offered in every card. `value` is exactly what ends up in the CSS. */
  var EASINGS = [
    { id: 'standard', label: 'Standard', value: 'cubic-bezier(0.4, 0, 0.2, 1)' },
    { id: 'smooth', label: 'Smooth', value: 'cubic-bezier(0.4, 0, 0.6, 1)' },
    { id: 'ease', label: 'Ease', value: 'ease' },
    { id: 'ease-in', label: 'Ease in', value: 'ease-in' },
    { id: 'ease-out', label: 'Ease out', value: 'ease-out' },
    { id: 'ease-in-out', label: 'Ease in-out', value: 'ease-in-out' },
    { id: 'linear', label: 'Linear', value: 'linear' },
    { id: 'overshoot', label: 'Overshoot', value: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
    { id: 'anticipate', label: 'Anticipate', value: 'cubic-bezier(0.36, 0, 0.66, -0.56)' },
  ];

  var CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'basic', label: 'Basic' },
    { id: 'advanced', label: 'Advanced' },
    { id: 'effects', label: 'Effects' },
    { id: 'bars', label: 'Bars' },
  ];

  var ANIMATIONS = [
    /* ------------------------------------------------------------------ Basic */
    {
      id: 'bouncing-ball',
      name: 'Bouncing Ball',
      category: 'basic',
      tags: ['ball', 'bounce', 'loop', 'loader'],
      use: 'Playful loading states and empty screens.',
      color: '#e4572e',
      duration: 1,
      easing: 'anticipate',
      html: '<div class="am-bouncing-ball"></div>',
      css: `.am-bouncing-ball {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: {{color}};
  animation: am-bounce {{duration}} {{easing}} infinite;
}

@keyframes am-bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-60px);
  }
}`,
    },
    {
      id: 'pulse',
      name: 'Pulse',
      category: 'basic',
      tags: ['pulse', 'heartbeat', 'attention', 'loop'],
      use: 'Drawing the eye to a status dot or a call to action.',
      color: '#3b6cff',
      duration: 2,
      easing: 'smooth',
      html: '<div class="am-pulse"></div>',
      css: `.am-pulse {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: {{color}};
  animation: am-pulse {{duration}} {{easing}} infinite;
}

@keyframes am-pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.8;
  }
}`,
    },
    {
      id: 'rotating-square',
      name: 'Rotating Square',
      category: 'basic',
      tags: ['rotate', 'square', 'loop', 'loader'],
      use: 'A simple, low-cost loading indicator.',
      color: '#7c5cff',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-rotating-square"></div>',
      css: `.am-rotating-square {
  width: 50px;
  height: 50px;
  background: {{color}};
  animation: am-rotate {{duration}} {{easing}} infinite;
}

@keyframes am-rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}`,
    },
    {
      id: 'sliding-bar',
      name: 'Sliding Bar',
      category: 'basic',
      tags: ['bars', 'bar', 'slide', 'loader', 'loop'],
      use: 'A bar that sweeps across its track, for quick waits.',
      color: '#0ea5b7',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-sliding-bar"></div>',
      css: `.am-sliding-bar {
  width: 80%;
  height: 8px;
  border-radius: 4px;
  background: {{color}};
  animation: am-slide {{duration}} {{easing}} infinite;
}

/* The parent needs overflow: hidden so the bar is clipped at the edges. */
@keyframes am-slide {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(100%);
  }
}`,
    },
    {
      id: 'fade',
      name: 'Fade',
      category: 'basic',
      tags: ['fade', 'opacity', 'loop'],
      use: 'A gentle breathing effect for placeholders.',
      color: '#14a273',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-fade"></div>',
      css: `.am-fade {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: {{color}};
  animation: am-fade {{duration}} {{easing}} infinite;
}

@keyframes am-fade {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}`,
    },
    {
      id: 'scale',
      name: 'Scale',
      category: 'basic',
      tags: ['scale', 'grow', 'loop'],
      use: 'Emphasis for badges, counters and buttons.',
      color: '#e5487f',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-scale"></div>',
      css: `.am-scale {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: {{color}};
  animation: am-scale {{duration}} {{easing}} infinite;
}

@keyframes am-scale {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}`,
    },
    {
      id: 'floating',
      name: 'Floating',
      category: 'basic',
      tags: ['float', 'hover', 'loop'],
      use: 'Hero illustrations and badges that should feel weightless.',
      color: '#3b6cff',
      duration: 3,
      easing: 'standard',
      html: '<div class="am-floating"></div>',
      css: `.am-floating {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: {{color}};
  animation: am-floating {{duration}} {{easing}} infinite;
}

@keyframes am-floating {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}`,
    },
    {
      id: 'spinner',
      name: 'Spinner',
      category: 'basic',
      tags: ['spinner', 'loader', 'ring', 'rotate', 'loop'],
      use: 'The classic indeterminate loading ring.',
      color: '#e4572e',
      duration: 1,
      easing: 'linear',
      html: '<div class="am-spinner" role="status" aria-label="Loading"></div>',
      css: `.am-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba({{rgb}}, 0.2);
  border-top-color: {{color}};
  border-radius: 50%;
  animation: am-spin {{duration}} {{easing}} infinite;
}

@keyframes am-spin {
  to {
    transform: rotate(360deg);
  }
}`,
    },
    {
      id: 'progress-bar-fill',
      name: 'Progress Bar Fill',
      category: 'basic',
      tags: ['bars', 'bar', 'progress', 'fill', 'once'],
      use: 'A determinate bar that fills once, for example on page load.',
      once: true,
      color: '#14a273',
      duration: 2.5,
      easing: 'standard',
      html: '<div class="am-progress-fill" role="progressbar" aria-label="Progress"></div>',
      css: `.am-progress-fill {
  width: 80%;
  height: 16px;
  border-radius: 999px;
  /* Track and fill are one element: the fill is a background that grows. */
  background:
    linear-gradient({{color}}, {{color}}) left / 0% 100% no-repeat,
    rgba({{rgb}}, 0.15);
  animation: am-progress {{duration}} {{easing}} forwards;
}

@keyframes am-progress {
  to {
    background-size: 100% 100%;
  }
}`,
    },
    {
      id: 'indeterminate-bar',
      name: 'Indeterminate Bar',
      category: 'basic',
      tags: ['bars', 'bar', 'loader', 'progress', 'loop'],
      use: 'Loading when you cannot know how long it will take.',
      color: '#7c5cff',
      duration: 1.6,
      easing: 'standard',
      html: '<div class="am-indeterminate" role="progressbar" aria-label="Loading"></div>',
      css: `.am-indeterminate {
  position: relative;
  width: 80%;
  height: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba({{rgb}}, 0.18);
}

.am-indeterminate::before {
  content: '';
  position: absolute;
  inset: 0;
  width: 40%;
  border-radius: inherit;
  background: {{color}};
  animation: am-indeterminate {{duration}} {{easing}} infinite;
}

@keyframes am-indeterminate {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(250%);
  }
}`,
    },
    {
      id: 'striped-progress',
      name: 'Striped Progress',
      category: 'basic',
      tags: ['bars', 'bar', 'progress', 'stripes', 'loop'],
      use: 'A busy, “work in progress” bar with moving stripes.',
      color: '#0ea5b7',
      duration: 0.8,
      easing: 'linear',
      controlEasing: false,
      html: '<div class="am-striped" role="progressbar" aria-label="Working"></div>',
      css: `.am-striped {
  width: 80%;
  height: 18px;
  border-radius: 999px;
  background: repeating-linear-gradient(
    45deg,
    {{color}} 0 10px,
    {{color2}} 10px 20px
  );
  /* 28.28px = one 20px stripe period measured along the horizontal axis. */
  background-size: 28.28px 28.28px;
  animation: am-stripes {{duration}} linear infinite;
}

@keyframes am-stripes {
  to {
    background-position: 28.28px 0;
  }
}`,
    },

    /* --------------------------------------------------------------- Advanced */
    {
      id: 'wave',
      name: 'Wave',
      category: 'advanced',
      tags: ['bars', 'wave', 'stagger', 'loop'],
      use: 'A row of bars rising and falling in sequence.',
      color: '#3b6cff',
      duration: 1.2,
      easing: 'ease-in-out',
      html:
        '<div class="am-wave" role="status" aria-label="Loading">' +
        '<span style="--i:0"></span><span style="--i:1"></span><span style="--i:2"></span>' +
        '<span style="--i:3"></span><span style="--i:4"></span></div>',
      css: `.am-wave {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 80px;
}

.am-wave span {
  width: 10px;
  height: 100%;
  border-radius: 999px;
  background: {{color}};
  animation: am-wave {{duration}} {{easing}} infinite;
  /* Negative delay: every bar is already moving when the page loads. */
  animation-delay: calc({{duration}} * var(--i) / -8);
}

@keyframes am-wave {
  0%,
  100% {
    transform: scaleY(0.3);
  }
  50% {
    transform: scaleY(1);
  }
}`,
    },
    {
      id: 'gradient',
      name: 'Gradient',
      category: 'advanced',
      tags: ['gradient', 'colour', 'loop'],
      use: 'Slowly shifting colour for backgrounds and buttons.',
      color: '#7c5cff',
      duration: 3,
      easing: 'standard',
      html: '<div class="am-gradient"></div>',
      css: `.am-gradient {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: linear-gradient(45deg, {{color}}, {{color2}});
  background-size: 200% 200%;
  animation: am-gradient {{duration}} {{easing}} infinite;
}

@keyframes am-gradient {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}`,
    },
    {
      id: 'morphing',
      name: 'Morphing',
      category: 'advanced',
      tags: ['morph', 'shape', 'radius', 'loop'],
      use: 'Switching between square and circle for toggles and avatars.',
      color: '#14a273',
      duration: 3,
      easing: 'standard',
      html: '<div class="am-morph"></div>',
      css: `.am-morph {
  width: 60px;
  height: 60px;
  background: {{color}};
  animation: am-morph {{duration}} {{easing}} infinite;
}

@keyframes am-morph {
  0%,
  100% {
    border-radius: 0;
  }
  50% {
    border-radius: 50%;
  }
}`,
    },
    {
      id: 'heartbeat',
      name: 'Heartbeat',
      category: 'advanced',
      tags: ['heart', 'pulse', 'double', 'loop'],
      use: 'A double-beat for likes, favourites and health indicators.',
      color: '#e5487f',
      duration: 1,
      easing: 'standard',
      html: '<div class="am-heartbeat"></div>',
      css: `.am-heartbeat {
  position: relative;
  width: 40px;
  height: 40px;
  background: {{color}};
  transform: rotate(45deg);
  animation: am-heartbeat {{duration}} {{easing}} infinite;
}

.am-heartbeat::before,
.am-heartbeat::after {
  content: '';
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: {{color}};
}

.am-heartbeat::before {
  left: -20px;
}

.am-heartbeat::after {
  top: -20px;
}

@keyframes am-heartbeat {
  0%,
  28%,
  70%,
  100% {
    transform: rotate(45deg) scale(1);
  }
  14%,
  42% {
    transform: rotate(45deg) scale(1.3);
  }
}`,
    },
    {
      id: 'flip',
      name: 'Flip',
      category: 'advanced',
      tags: ['flip', '3d', 'rotate', 'loop'],
      use: 'Card and badge reveals with a bit of depth.',
      color: '#0ea5b7',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-flip"></div>',
      css: `.am-flip {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: {{color}};
  animation: am-flip {{duration}} {{easing}} infinite;
}

@keyframes am-flip {
  from {
    transform: perspective(400px) rotateY(0);
  }
  to {
    transform: perspective(400px) rotateY(360deg);
  }
}`,
    },
    {
      id: 'equalizer',
      name: 'Equalizer',
      category: 'advanced',
      tags: ['bars', 'equalizer', 'audio', 'music', 'loop'],
      use: 'An audio level meter, for “now playing” and recording states.',
      color: '#e4572e',
      duration: 0.9,
      easing: 'ease-in-out',
      html:
        '<div class="am-equalizer" role="img" aria-label="Playing">' +
        '<span style="--s:1"></span><span style="--s:0.7"></span><span style="--s:1.25"></span>' +
        '<span style="--s:0.85"></span><span style="--s:1.1"></span></div>',
      css: `.am-equalizer {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 80px;
}

.am-equalizer span {
  width: 12px;
  height: 100%;
  border-radius: 4px 4px 0 0;
  background: {{color}};
  transform-origin: bottom;
  /* --s gives each bar its own speed so they never move in lockstep. */
  animation: am-equalizer calc({{duration}} * var(--s)) {{easing}} infinite alternate;
  animation-delay: calc(var(--s) * -0.4s);
}

@keyframes am-equalizer {
  from {
    transform: scaleY(0.15);
  }
  to {
    transform: scaleY(1);
  }
}`,
    },
    {
      id: 'settled-bar-wave',
      name: 'Settled Bar Wave',
      category: 'advanced',
      tags: ['bars', 'wave', 'stagger', 'settle', 'once'],
      use: 'A wave that rolls through a row of bars and then settles flat, for success and “done” moments.',
      once: true,
      color: '#7c5cff',
      duration: 1.4,
      easing: 'standard',
      html:
        '<div class="am-settle">' +
        '<span style="--i:0"></span><span style="--i:1"></span><span style="--i:2"></span>' +
        '<span style="--i:3"></span><span style="--i:4"></span><span style="--i:5"></span></div>',
      css: `.am-settle {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 80px;
}

.am-settle span {
  width: 10px;
  height: 56px;
  border-radius: 999px;
  background: {{color}};
  /* "both" keeps the first frame during the delay and the last frame afterwards. */
  animation: am-settle {{duration}} {{easing}} both;
  animation-delay: calc(var(--i) * 0.1s);
}

@keyframes am-settle {
  0% {
    transform: scaleY(0.2);
    opacity: 0.4;
  }
  45% {
    transform: scaleY(1.35);
    opacity: 1;
  }
  100% {
    transform: scaleY(1);
    opacity: 1;
  }
}`,
    },

    /* ---------------------------------------------------------------- Effects */
    {
      id: 'typing',
      name: 'Typing',
      category: 'effects',
      tags: ['text', 'typewriter', 'caret', 'loop'],
      use: 'A typewriter reveal for headlines and terminal-style text.',
      color: '#3b6cff',
      duration: 3,
      easing: 'standard',
      controlEasing: false,
      html: '<div class="am-typing">Hello, Animotion</div>',
      css: `.am-typing {
  /* Monospace + ch units: each character is exactly 1ch wide, so steps() lands on whole letters. */
  box-sizing: content-box;
  width: 16ch;
  overflow: hidden;
  white-space: nowrap;
  border-right: 2px solid {{color}};
  font: 500 1.25rem/1.4 ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  animation:
    am-typing {{duration}} steps(16) infinite,
    am-caret 0.8s step-end infinite;
}

@keyframes am-typing {
  from {
    width: 0;
  }
  60%,
  100% {
    width: 16ch;
  }
}

@keyframes am-caret {
  50% {
    border-color: transparent;
  }
}`,
    },
    {
      id: 'shake',
      name: 'Shake',
      category: 'effects',
      tags: ['shake', 'error', 'validation', 'loop'],
      use: 'Rejecting invalid input, such as a wrong password.',
      color: '#e4572e',
      duration: 0.5,
      easing: 'anticipate',
      html: '<div class="am-shake"></div>',
      css: `.am-shake {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: {{color}};
  animation: am-shake {{duration}} {{easing}} infinite;
}

@keyframes am-shake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-8px);
  }
  75% {
    transform: translateX(8px);
  }
}`,
    },
    {
      id: 'border',
      name: 'Border',
      category: 'effects',
      tags: ['border', 'outline', 'colour', 'loop'],
      use: 'Highlighting a focused or selected card.',
      color: '#14a273',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-border"></div>',
      css: `.am-border {
  width: 60px;
  height: 60px;
  border: 3px solid {{color}};
  border-radius: 12px;
  animation: am-border {{duration}} {{easing}} infinite;
}

@keyframes am-border {
  0%,
  100% {
    border-color: {{color}};
  }
  50% {
    border-color: {{color2}};
  }
}`,
    },
    {
      id: 'glitch',
      name: 'Glitch',
      category: 'effects',
      tags: ['glitch', 'distortion', 'clip-path', 'loop'],
      use: 'A digital distortion for error screens and headings.',
      color: '#7c5cff',
      duration: 1,
      easing: 'standard',
      html: '<div class="am-glitch"></div>',
      css: `.am-glitch {
  position: relative;
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: {{color}};
  animation: am-glitch {{duration}} {{easing}} infinite;
}

.am-glitch::before,
.am-glitch::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 12px;
  animation: am-glitch-slice {{duration}} linear infinite alternate-reverse;
}

.am-glitch::before {
  left: 3px;
  background: {{color2}};
}

.am-glitch::after {
  left: -3px;
  background: {{color}};
  animation-delay: calc({{duration}} / -3);
}

@keyframes am-glitch {
  0%,
  100% {
    transform: translate(0);
  }
  25% {
    transform: translate(-4px, 4px);
  }
  50% {
    transform: translate(-4px, -4px);
  }
  75% {
    transform: translate(4px, 4px);
  }
}

@keyframes am-glitch-slice {
  0% {
    clip-path: inset(20% 0 30% 0);
  }
  25% {
    clip-path: inset(65% 0 15% 0);
  }
  50% {
    clip-path: inset(40% 0 45% 0);
  }
  75% {
    clip-path: inset(75% 0 5% 0);
  }
  100% {
    clip-path: inset(10% 0 70% 0);
  }
}`,
    },
    {
      id: 'neon',
      name: 'Neon',
      category: 'effects',
      tags: ['neon', 'glow', 'light', 'loop'],
      use: 'A flickering glow for dark, high-energy interfaces.',
      color: '#e5487f',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-neon"></div>',
      css: `.am-neon {
  width: 60px;
  height: 60px;
  border: 2px solid {{color}};
  border-radius: 12px;
  box-shadow:
    0 0 10px {{color}},
    0 0 24px {{color}},
    inset 0 0 10px rgba({{rgb}}, 0.5);
  animation: am-neon {{duration}} {{easing}} infinite;
}

@keyframes am-neon {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.45;
  }
}`,
    },
    {
      id: 'ripple',
      name: 'Ripple',
      category: 'effects',
      tags: ['ripple', 'sonar', 'ring', 'loop'],
      use: 'Rings that spread out from a point, for live and recording indicators.',
      color: '#0ea5b7',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-ripple"></div>',
      css: `.am-ripple {
  position: relative;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: {{color}};
}

.am-ripple::before,
.am-ripple::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px solid {{color}};
  border-radius: 50%;
  animation: am-ripple {{duration}} {{easing}} infinite;
}

/* The second ring starts half a cycle behind the first. */
.am-ripple::after {
  animation-delay: calc({{duration}} / -2);
}

@keyframes am-ripple {
  from {
    transform: scale(1);
    opacity: 0.8;
  }
  to {
    transform: scale(4);
    opacity: 0;
  }
}`,
    },
    {
      id: 'shimmer',
      name: 'Shimmer',
      category: 'effects',
      tags: ['shimmer', 'skeleton', 'loader', 'loop'],
      use: 'Skeleton placeholders while content loads.',
      color: '#3b6cff',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-shimmer"></div>',
      css: `.am-shimmer {
  position: relative;
  width: 120px;
  height: 60px;
  overflow: hidden;
  border-radius: 12px;
  background: {{color}};
}

.am-shimmer::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 0;
  width: 50%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
  transform: translateX(-100%);
  animation: am-shimmer {{duration}} {{easing}} infinite;
}

@keyframes am-shimmer {
  to {
    transform: translateX(300%);
  }
}`,
    },
    {
      id: 'pulse-bar',
      name: 'Pulse Bar',
      category: 'effects',
      tags: ['bars', 'bar', 'pulse', 'glow', 'loop'],
      use: 'A glowing bar for live data and level meters.',
      color: '#e4572e',
      duration: 1.5,
      easing: 'standard',
      html: '<div class="am-pulse-bar"></div>',
      css: `.am-pulse-bar {
  width: 40px;
  height: 120px;
  border-radius: 8px;
  background: {{color}};
  animation: am-pulse-bar {{duration}} {{easing}} infinite;
}

@keyframes am-pulse-bar {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba({{rgb}}, 0.7);
    transform: scaleY(1);
  }
  50% {
    box-shadow: 0 0 20px 10px rgba({{rgb}}, 0.2);
    transform: scaleY(1.1);
  }
}`,
    },
    {
      id: 'color-fade-bar',
      name: 'Color Fade Bar',
      category: 'effects',
      tags: ['bars', 'bar', 'colour', 'fade', 'status', 'loop'],
      use: 'A status bar that drifts between two related colours.',
      color: '#14a273',
      duration: 2,
      easing: 'standard',
      html: '<div class="am-color-fade-bar"></div>',
      css: `.am-color-fade-bar {
  width: 40px;
  height: 120px;
  border-radius: 8px;
  background: {{color}};
  animation: am-color-fade {{duration}} {{easing}} infinite alternate;
}

@keyframes am-color-fade {
  from {
    background: {{color}};
  }
  to {
    background: {{color2}};
  }
}`,
    },
  ];

  window.AnimotionData = { ANIMATIONS: ANIMATIONS, EASINGS: EASINGS, CATEGORIES: CATEGORIES };
})();
