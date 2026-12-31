/* CHECKOUT ADAPTERS — commerce is INACTIVE. Nothing here takes payments.
   To go live, set LM_COMMERCE.enabled=true and provider to one of the adapters below, then fill that adapter in.
   Never put secret keys in this file: it is public. Secrets belong on a server/function (Stripe Checkout session creation, Shopify Storefront token is public-scoped only).
   Path of upgrade: 1) 'stripe-links' (a Payment Link per product, no server)  2) 'stripe-checkout' (serverless function creates the session)  3) 'shopify' (Storefront API cart). */
window.LM_COMMERCE={enabled:false,provider:'none'};
window.LM_CHECKOUT={
  none:{start:function(){return Promise.reject(new Error('not-connected'))}},
  /* items: [{id, title, qty, paymentLink}] — each product object carries a Stripe Payment Link URL (single item only). */
  'stripe-links':{start:function(items){var it=items[0]; if(!it||!it.paymentLink)return Promise.reject(new Error('missing-link')); location.href=it.paymentLink; return Promise.resolve()}},
  /* POST items to YOUR endpoint (e.g. a Netlify/Cloudflare function) that creates a Checkout Session and returns {url}. */
  'stripe-checkout':{endpoint:'', start:function(items){var self=this; if(!self.endpoint)return Promise.reject(new Error('missing-endpoint'));
    return fetch(self.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:items.map(function(i){return{id:i.id,qty:i.qty}})})}).then(function(r){if(!r.ok)throw new Error('http-'+r.status);return r.json()}).then(function(j){if(!j.url)throw new Error('no-url');location.href=j.url})}},
  /* Shopify Storefront API: create a cart with variant ids, then redirect to cart.checkoutUrl. */
  shopify:{domain:'', token:'', start:function(){return Promise.reject(new Error('not-implemented'))}}
};
