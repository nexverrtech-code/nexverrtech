import { useSyncExternalStore } from 'react';

/**
 * One enquiry dialog for the whole app, opened from any call to action.
 *
 * This is a small store rather than React context on purpose. A context change
 * re-renders every subtree beneath its provider, which would force homepage
 * sections that have not hydrated yet to throw away their static HTML.
 */
interface InquiryState {
  isOpen: boolean;
  /** Service to preselect in the form. */
  presetService?: string;
}

const CLOSED: InquiryState = { isOpen: false };
let state = CLOSED;
const listeners = new Set<() => void>();

function set(next: InquiryState) {
  state = next;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const openInquiry = (presetService?: string) => set({ isOpen: true, presetService });
export const closeInquiry = () => set({ ...state, isOpen: false });

/** Actions only: does not re-render when the dialog opens. */
export const useInquiry = () => ({ openInquiry, closeInquiry });

export const useInquiryState = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => CLOSED,
  );
