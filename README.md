৫ টি প্রশ্নের উত্তর নিম্নে দেওয়া হলো ঃ

১। Interface vs Type

Interface :

- Object-er shape define করতে ভালো
- Extend করা যায়
- Automatic merge হয়

Type:

- Flexible (union, intersection ইত্যাদি)
- Merge হয় না

উদাহরণঃ

```ts
interface User {
  name: string;
}

type Person = {
  name: string;
};
```

২। keyof কী?

কোনো object-এর সব key-এর union তৈরি করে।

উদাহরণঃ

```ts
type User = {
  name: string;
  age: number;
};

type Keys = keyof User; // "name" | "age"
```

৩। any vs unknown vs never হলোঃ

any : সব allow করে । এতা ব্যবহার করা ঠিক নাহ ।

unknown : safe, আগে type-check করতে হয়

never : কখনো return হয় না infinite loop ইত্যাদি

উদাহরণঃ

```ts
let a: any = 10;
let b: unknown = 10;
let c: never;
```

৪। Enum fixed value set করে ।

উদাহরণঃ
Numeric Enum :

```ts
enum Role {
  Admin = 1,
  User,
  Guest,
}
```

String Enum :

```ts
enum Status {
  OK = "OK",
  FAIL = "FAIL",
}
```

---

৫। Union & Intersection

Union:

```ts
type Id = number | string;
```

Intersection:

```ts
type A = { name: string };
type B = { age: number };

type C = A & B; // { name: string; age: number }
```
