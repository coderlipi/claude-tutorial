// A tiny app that needs a secret key.
// The key lives in the .env file, never in the code.

const secret = process.env.PAYMENT_SECRET;

if (secret) {
  console.log("Payment secret loaded: yes");
} else {
  console.log("Payment secret loaded: no");
}
