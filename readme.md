# 📱 React Native To-Do App

A sleek, fully type-safe To-Do list application built with **React Native** and **TypeScript**. This app allows users to add tasks, mark them as completed, and view completed tasks in a separate section below active tasks. The input stays pinned at the bottom, and the task list is scrollable — perfect for mobile UX.

> ✅ Built with Expo, TypeScript, Jest, and React Testing Library

---

## 🎯 Features

- ✅ **Add new tasks** with a clean input bar
- ✅ **Mark tasks as completed** with a single tap
- ✅ **Auto-sorted sections**:
  - 🟢 Active Tasks
  - 🔵 Completed Tasks (shown below)
- ✅ **Pinned keyboard input** at the bottom of the screen
- ✅ **Scrollable task list** that doesn’t collapse on keyboard open
- ✅ **TypeScript** for full type safety
- ✅ **Unit tests** with Jest and React Testing Library
- ✅ **Responsive design** for all screen sizes

---

## 📸 Screenshots

| Home Screen | Keyboard Open |
|-----------|----------------|
| ![Home](screenshots/home.jpg) | ![Keyboard](screenshots/keyboard.jpg) |

> *(Add actual screenshots to a `/screenshots` folder in your repo)*

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (optional, for development)
- [Yarn](https://yarnpkg.com/) or [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
```bash
   git clone https://github.com/your-username/react-native-todolist.git
   cd react-native-todolist
```

2. Install Dependencies
```bash
yarn install
```
3. start dev server
```bash
npx expo start
```

4. Scan the QR code with the Expo Go app on your phone, or run in an emulator
```bash
npx expo start --ios
# or
npx expo start --android
```

### 🧪 Running Tests

This app includes unit tests for components using Jest and React Testing Library.
```bash
yarn test
```

Generate coverage report:
```bash
yarn test:coverage
```
### Project structure
```bash
react-native-todolist/
├── components/
│   └── Task.tsx           # Reusable task item
├── __tests__/
│   ├── App.test.tsx        # App component tests
│   └── Task.test.tsx       # Task component tests
├── App.tsx                 # Main app component
├── babel.config.js         # Babel config for Jest/TS
├── jest.config.js          # Jest configuration
├── tsconfig.json           # TypeScript config
└── README.md
```

### How It Works
- Tasks are stored in React state with a unique id, text, and completed flag.
- When a task is pressed, its completed status toggles.
- Active and completed tasks are filtered and displayed in separate sections.
- The input bar is fixed at the bottom using absolute positioning and KeyboardAvoidingView.
- The list is scrollable via ScrollView.

## Future Improvements
- Persist tasks with AsyncStorage
- Add task deletion or editing
- Support drag-and-drop reordering
- Dark mode toggle
- Add due dates or priorities
- Use Zustand or Context for global state

## 🤝 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

## 📄 License
This project is open source and available under the MIT License.

## 🙌 Acknowledgments
Built with Expo
Inspired by minimalist productivity apps
Thanks to Jest and Testing Library for great tooling