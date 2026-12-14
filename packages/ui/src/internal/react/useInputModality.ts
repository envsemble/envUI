'use client';

import { useEffect } from 'react';

const modalityAttribute = 'data-env-modality';
const trackedDocuments = new WeakSet<Document>();

const takesTyping = (target: EventTarget | null) =>
  target instanceof Element && target.matches(':read-write');

function movesFocus(event: KeyboardEvent) {
  if (!event.isTrusted || event.ctrlKey || event.metaKey || event.altKey || event.key === 'Shift')
    return false;
  return event.key === 'Tab' || !takesTyping(event.target);
}

function pressedBeforeTracking(document: Document) {
  const focused = document.activeElement;
  return focused !== null && focused !== document.body && !focused.matches(':focus-visible');
}

function trackInputModality(document: Document) {
  if (trackedDocuments.has(document)) return;
  trackedDocuments.add(document);
  const root = document.documentElement;
  const mark = (modality: 'pointer' | 'keyboard') =>
    root.getAttribute(modalityAttribute) !== modality &&
    root.setAttribute(modalityAttribute, modality);
  if (!root.hasAttribute(modalityAttribute) && pressedBeforeTracking(document)) mark('pointer');
  document.addEventListener('pointerdown', (event) => event.isTrusted && mark('pointer'), true);
  document.addEventListener('keydown', (event) => movesFocus(event) && mark('keyboard'), true);
}

/**
 * Records on the document element, as `data-env-modality`, whether the pointer or the keyboard acted
 * last, so a text control's focus frame shows for keyboard navigation and stays quiet when pressed
 * into. Without the attribute, before hydration or without scripts, the frame shows.
 */
export function useInputModality() {
  useEffect(() => {
    trackInputModality(document);
  }, []);
}
