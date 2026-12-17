# otp

A lib for stored OTPs. These are _not_ HOTPs or TOTPs. They are generated with
nodejs's `crypto.randomInt`. The API accepts an object with four storage
handling functions, but you could just as well squint and view them as general
callbacks. `delIfEqual` must be atomic: it deletes the key only if the key
still holds the given value, and returns the number of keys it deleted.

## Building

Run `nx build otp` to build the library.

## Using

```typescript
const storageAdapter = {
  set: async (key, value) => await store.upsert(key, value, config.ttl),
  get: async (key) => await store.get(key),
  del: async (key) => await store.del(key),
  // One Redis step, so a resend cannot write a new code between the GET and the DEL.
  delIfEqual: async (key, value) =>
    await redis.eval(DEL_IF_EQUAL_SCRIPT, 1, key, value),
};

const otpManager = new OtpManager(
  { kind: 'example', digits: 8, hashKey: config.otpHashKey },
  storageAdapter
);

const code = otpManager.create('acct_id_1912');
const isCodeValid = otpManager.isValid('acct_id_1912', '577311');
otpManager.delete('acct_id_1912');
```

`hashKey` is the HMAC key for the stored codes. It is a secret.

## Running unit tests

Run `nx test-unit otp` to execute the unit tests via [Jest](https://jestjs.io).
