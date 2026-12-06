// ─────────────────────────────────────────────────────────────────────────────
//  Real-Time Shared Reviews Configuration (Firebase Realtime Database)
//
//  By default, reviews are saved in the visitor's browser (localStorage) so
//  submitted reviews appear immediately.
//
//  To sync reviews across ALL visitors & devices in real time (e.g. when you
//  share the link with friends/clients):
//  1. Go to https://console.firebase.google.com and create a free project
//  2. Click Build -> Realtime Database -> Create Database -> Start in test mode
//  3. Set Database Rules to allow public reads & creating reviews:
//     { "rules": { "reviews": { ".read": true, ".write": true } } }
//  4. Copy your Database URL (e.g. https://growmax-reviews-default-rtdb.firebaseio.com)
//     and paste it below (no trailing slash).
// ─────────────────────────────────────────────────────────────────────────────

export const REVIEWS_CONFIG = {
  FIREBASE_DB_URL: 'https://growmax-reviews-default-rtdb.firebaseio.com',
};
