# express-typed-response

Typed and consistent API responses for Express.js.

## Installation
npm install express-typed-response

## Usage

```ts
sendSuccess(res, {
  message: "User created",
  data: user
});

sendError(res, {
  status: 401,
  message: "Unauthorized"
});
