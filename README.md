# 📱 React Native Cart App

A scalable React Native application built using **TypeScript**, **Redux**, and **Redux-Saga**, following **Atomic Design principles**.
The app demonstrates clean architecture, state management, and best practices used in production-grade mobile apps.

---

## 🚀 Features

* 🛒 Add to Cart with quantity handling
* ➕ Increment / ➖ Decrement item quantity
* ❌ Remove items from cart
* ❤️ Move items to favourites
* 🚫 Stock validation (Out of stock / insufficient stock)
* 🔄 Redux state management
* ⚡ Side effects handled using Redux-Saga
* 🧩 Atomic Design architecture

---

## 🧱 Project Architecture

This project follows **Atomic Design Pattern**:

```
src/
│
├── components/
│   ├── atoms/        # Buttons, Text, Inputs
│   ├── molecules/    # Card, List Item
│   ├── organisms/    # Product List, Cart List
│
├── screens/          # Screens (Home, Cart)
├── navigation/       # Navigation setup
├── redux/
│   ├── actions/
│   ├── reducers/
│   ├── sagas/
│   ├── store.ts
│
├── services/         # API layer
├── utils/            # Helpers & constants
├── types/            # TypeScript types
```

---

## ⚙️ Tech Stack

* **React Native CLI**
* **TypeScript**
* **Redux**
* **Redux-Saga**
* **Atomic Design Pattern**

---

## 🛠️ Installation

```bash
# Clone the repo
git clone https://github.com/mayursadgir22/ECommerce.git

# Navigate to project
cd ECommerce

# Install dependencies
npm install
# or
yarn install
```

---

## ▶️ Running the App

### Start Metro

```bash
npx react-native start
```

### Run Android

```bash
npx react-native run-android
```

### Run iOS

```bash
npx react-native run-ios
```

---

## 🧠 Key Implementation Details

### ✅ Cart Logic

* Prevents duplicate items
* Updates quantity if item already exists
* Handles minimum order quantity
* Ensures stock validation before adding

### ✅ Redux Flow

```
UI → Action → Reducer → Store → UI Update
```

### ✅ Saga Usage

* Handles async flows (API calls, retries, etc.)
* Keeps components clean and focused

---

## 📦 Scripts

```bash
npm start        # Start Metro
npm run android  # Run Android app
npm run ios      # Run iOS app
```

---

## 🧪 Best Practices Followed

* ❌ No inline functions in components
* ✅ Proper use of `useCallback` & memoization
* ✅ Clean separation of concerns
* ✅ Scalable folder structure
* ✅ Type-safe code with TypeScript

---

## 👨‍💻 Author

**Mayur Sadgir**
---