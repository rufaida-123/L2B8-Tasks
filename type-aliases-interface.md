# Core Differences Between Type Aliases and Interfaces in TypeScript

Introduction: Type aliases and interfaces are two main tools used to define object structures in TypeScript. They are very similar, but they have some differences in functionality and usage.

## Core differences between Type Aliases and Interface

1. Type alias is defined using the `type` keyword, while Interface is defined using the `interface` keyword.

```typescript
type User = {
  name: string;
  id: number;
};
interface User {
  name: string;
  id: number;
}
```

2. Type uses the `&` operator to combine multiple types, while Interface uses the `extends`
keyword to inherit from other interfaces.

```typescript
type Student = User & {
  Department: string;
};

interface Student extends User {
  Department: string;
}
```


3. Type does not support declaration merging, while interfaces do.

## When should you choose one over the other

### Use Type alias

- When you want to define a union or intersection type, primitive types or tuples.

### Use Interface

- If you are defining a structure that will be extended by other interfaces.

Interfaces are generally recommended for defining object structures, while type aliases are better for complex types.
