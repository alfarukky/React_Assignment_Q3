# State Ownership and Responsibility

This repository demonstrates that not all React state should be global.
Each feature uses a different state management strategy.

---

## 1. Theme Selection
- **State lives:** ThemeContext Provider
- **Who can modify:** Any component using the context
- **Strategy:** React Context
- **Scaling issue:** Unnecessary re-renders if overused

---

## 2. Modal Visibility
- **State lives:** PageWithModal component
- **Who can modify:** Owning component only
- **Strategy:** Local useState
- **Scaling issue:** Prop drilling if lifted too high

---

## 3. Notification Count
- **State lives:** Notifications component
- **Who can modify:** Via dispatch actions only
- **Strategy:** useReducer (Flux-style)
- **Scaling issue:** Reducer duplication without central store

---

## 4. User Authorization Level
- **State lives:** External auth service
- **Who can modify:** Backend/auth layer
- **Strategy:** Derived state via props
- **Scaling issue:** Frontend-only checks are insecure

---

## What Flux Prevents
- Arbitrary state mutation
- Circular data flow
- Difficult debugging
- Unpredictable state changes

## What Flux Does NOT Prevent
- Poor state design
- Excessive global state
- Performance problems
- Overengineering

---

### Key Lesson
State should live as close as possible to where it is used.
