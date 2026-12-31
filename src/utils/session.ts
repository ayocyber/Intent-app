import { Href, router } from 'expo-router';

/** Clears the screens behind us, so Back cannot return to another account's screens. */
export function startAt(href: Href) {
  if (router.canDismiss()) router.dismissAll();
  router.replace(href);
}
