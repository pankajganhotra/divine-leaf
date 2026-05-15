window.TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "price": 349,
  "oldPrice": 499,
  "razorpayKey": "rzp_test_YourKeyHere"
}/*EDITMODE-END*/;

window.PRODUCT = {
  name: 'Divine Leaf Organic Golden Henna',
  meta: 'Pure Gold & Organic Henna · 100g · Made in India',
  img: 'uploads/Screenshot 2026-05-01 at 5.03.28 PM.png',
};
window.SHIPPING_THRESHOLD = 499;
window.SHIPPING_COST = 49;

window.genOrderId = function() {
  return 'DL' + Date.now().toString(36).toUpperCase();
};
