# TaskFlow

**Author:** Vladimir Marinov  
**Project:** SoftUni React Native Final Exam  
**Version:** 1.0.0  
**Category:** Productivity / Task Management

## Download Android APK

[Download TaskFlow v1.0.0 – Android APK](https://github.com/vlastomar/taskflow-react-native-vladimir-marinov/releases/download/v1.0.0/TaskFlow_Vladimir_Marinov-v1.0.0.apk)

[GitHub Release v1.0.0](https://github.com/vlastomar/taskflow-react-native-vladimir-marinov/releases/tag/v1.0.0)

The application is available as a standalone Android APK and does not require Expo Go or a running development server.

### APK Installation

1. Download the APK file using the link above.
2. Open the downloaded file on your Android device.
3. Allow installation from the download source if Android requests permission.
4. Install and open TaskFlow.
5. Register a new account or log in with an existing account.

An internet connection is required for Firebase services.

---

## Technologies Used

- React Native
- React
- JavaScript
- Expo SDK 54
- React Navigation
- Native Stack Navigator
- Bottom Tab Navigator
- Firebase Authentication
- Cloud Firestore REST API
- Expo SecureStore
- Expo Location
- EAS Build
- Git and GitHub

## Installation and Setup

### Prerequisites

- Node.js 20.19 or newer
- npm
- Git
- Expo Go compatible with Expo SDK 54
- Firebase project

### Clone the Repository

```bash
git clone https://github.com/vlastomar/taskflow-react-native-vladimir-marinov.git
cd taskflow-react-native-vladimir-marinov
```

### Install Dependencies

```bash
npm install
```

### Firebase Configuration

1. Create a Firebase project in the Firebase Console.
2. Register a Web application.
3. Enable Email/Password authentication.
4. Create a Cloud Firestore database.
5. Apply the security rules provided in `firestore.rules`.
6. Create a `.env` file in the project root using `.env.example` as a template.

```env
EXPO_PUBLIC_FIREBASE_KEY=your_web_api_key
EXPO_PUBLIC_FIREBASE_PROJECT=your_project_id
```

Replace the placeholder values with your Firebase configuration.

### Run the Application

```bash
npx expo start
```

Scan the QR code using Expo Go on your Android device.

If necessary, start Expo using LAN mode:

```bash
npx expo start --lan --port 8090
```

The development computer and mobile device should be connected to the same network when using LAN mode.

### Android Build

The Android APK was generated using Expo Application Services.

```bash
npx eas-cli build --platform android --profile preview
```

Building under a different Expo account requires an appropriate EAS project configuration and Firebase environment variables.

---

## Functional Guide

### 1. Project Overview

**Application Name:** TaskFlow

**Application Category / Topic:** Productivity and Personal Task Management

**Main Purpose:**

TaskFlow is a mobile application designed to help users organize and manage their daily tasks. Users can create, edit, complete, search, filter and delete personal tasks. The application also allows users to attach their current GPS location to a task.

All task data is stored in Cloud Firestore and associated with the authenticated user.

### 2. User Access & Permissions

#### Guest (Not Authenticated)

Unauthenticated users can access:

- Login screen
- Register screen

Guests cannot access personal tasks or protected application screens.

#### Authenticated User

Authenticated users can access:

- My Tasks
- Task Details
- Create Task
- Edit Task
- Task Location
- Profile

Users can create, read, update and delete their own tasks.

Firebase security rules restrict access to task documents belonging to the authenticated user.

### 3. Authentication & Session Handling

#### Authentication Flow

1. When the application starts, it checks for a previously saved authentication session.
2. If a valid session can be restored, the user enters the main application.
3. Otherwise, the authentication screens are displayed.
4. Users can register or log in using an email address and password.
5. Successful authentication grants access to the protected application screens.
6. Logging out removes the saved session and returns the user to the authentication screens.

#### Session Persistence

Authentication session information is stored using Expo SecureStore.

The application restores the saved session and refreshes authentication tokens when required.

Users can remain logged in after closing and reopening the application.

### 4. Navigation Structure

#### Root Navigation Logic

The application separates authenticated and unauthenticated navigation.

Unauthenticated users have access to Login and Register.

Authenticated users have access to the main application.

#### Main Navigation

The application uses React Navigation with Native Stack and Bottom Tab navigators.

The two main tabs are:

- My Tasks
- Profile

#### Nested Navigation

The authenticated navigation structure includes the main tabs and task-related stack screens.

The application contains eight main screens:

| Screen | Purpose |
|---|---|
| Login | User authentication |
| Register | Account creation |
| My Tasks | Task overview and management |
| Task Details | Detailed task information |
| Create Task | Create a new task |
| Edit Task | Update an existing task |
| Task Location | Display saved GPS coordinates |
| Profile | Account information and logout |

The dynamic screens are Task Details, Edit Task and Task Location.

These screens display information associated with the selected task.

### 5. List → Details Flow

#### List / Overview Screen

The My Tasks screen displays the authenticated user's tasks retrieved from Cloud Firestore.

Users can:

- Browse their tasks.
- Search tasks by title.
- Filter tasks by completion status.
- Filter tasks by priority.
- Create a new task.
- Open task details.
- Refresh the task list.

#### Details Screen

Selecting a task opens its details screen.

The selected task ID is passed through navigation route parameters.

The application retrieves the corresponding task information from Firestore.

The details screen displays:

- Title
- Description
- Priority
- Completion status
- Attached location

Users can navigate to the editing screen, view location details or delete the task.

### 6. Data Source & Backend

**Backend Type:** Real Backend – Firebase

TaskFlow uses Firebase Authentication and Cloud Firestore through REST API requests.

Firebase Authentication manages user registration, login and authentication tokens.

Cloud Firestore stores personal task data.

Task documents are organized under the following structure:

```text
users/{userId}/tasks/{taskId}
```

Each task contains:

| Field | Description |
|---|---|
| title | Task title |
| description | Task description |
| priority | Task priority |
| done | Completion status |
| location | Optional GPS coordinates |

Firestore security rules restrict access to the authenticated user's own tasks.

The application uses real network requests rather than hardcoded task data.

### 7. Data Operations (CRUD)

#### Read (GET)

Tasks are retrieved from Firestore and displayed on the My Tasks screen.

Individual task documents are retrieved when opening dynamic task screens.

#### Create (POST)

Users can create a task by completing the New Task form.

Validated task data is sent to Firestore and stored under the authenticated user's account.

#### Update (PATCH)

Users can modify existing tasks, including their title, description, priority, completion status and location.

#### Delete (DELETE)

Users can delete tasks from the task details screen.

A confirmation dialog is displayed before deletion.

The task list is refreshed when the user returns to it after a successful operation.

### 8. Forms & Validation

The application uses custom validation logic to prevent invalid form submissions.

Standard text inputs are combined with additional input controls:

- Custom priority picker
- Completion status switch

The application uses scrollable form layouts, keyboard-aware components, safe area handling and a configured status bar.

### 9. List of Forms and Validation Rules

#### Forms Used

- Login Form
- Registration Form
- Create Task Form
- Edit Task Form

#### Validation Rules

| Field | Validation |
|---|---|
| Email | Required and valid email format |
| Password | Required and minimum 6 characters |
| Confirm Password | Must match the password during registration |
| Task Title | Required, minimum 3 and maximum 80 characters |
| Task Description | Required, minimum 5 characters |

The task title and password fields demonstrate multiple validation rules.

Invalid submissions display an error message and prevent the corresponding operation.

### 10. Native Device Features

**Native Feature:** GPS Location

**Library:** Expo Location

The GPS functionality is available when creating or editing a task.

The application requests foreground location permission and retrieves the current device coordinates.

Latitude and longitude are attached to the task and saved in Cloud Firestore.

Saved coordinates can be viewed on the Task Location screen.

Location is optional. If the user denies location permission, the application handles the refusal and allows the user to continue without attaching a location.

### 11. Typical User Flow

1. Open TaskFlow.
2. Register a new account or log in.
3. Open the My Tasks screen.
4. Create a new task.
5. Enter a title and description.
6. Select a priority.
7. Optionally attach the current GPS location.
8. Save the task.
9. Open its details.
10. Edit the task or mark it as completed.
11. Search or filter existing tasks.
12. Delete unnecessary tasks.
13. Open the Profile screen.
14. Log out.

### 12. Error & Edge Case Handling

The application includes handling for:

- Invalid authentication credentials.
- Invalid form input.
- Firebase request errors.
- Loading states during asynchronous operations.
- Empty task lists.
- Missing task location.
- Denied location permission.
- Task deletion confirmation.

Errors are communicated through the application interface.

---

## Project Structure

```text
TaskFlow/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   └── styles/
├── App.js
├── app.json
├── eas.json
├── firestore.rules
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

The project uses a modular architecture to separate screens, reusable components, authentication, navigation, API services and styling.

## Testing

The application was tested on a physical Samsung Galaxy A22 Android device.

| Test | Result |
|---|---|
| Expo Doctor | 18/18 checks passed |
| Android APK build | Passed |
| Standalone application startup | Passed |
| Login | Passed |
| Existing task retrieval | Passed |
| Task creation | Passed |
| Task editing | Passed |
| Task completion | Passed |
| Task deletion | Passed |
| Search | Passed |
| Status and priority filtering | Passed |
| GPS location capture | Passed |
| Location details | Passed |
| Empty field validation | Passed |
| Location permission denial | Passed |
| Logout | Passed |
| Repeated login | Passed |
| User registration | Passed |
| User data isolation | Passed |
| Session persistence | Passed |

All 18 functional APK test scenarios were reported as successful during manual testing.

## Deployment

- Platform: Android
- Build service: Expo EAS Build
- Build type: APK
- Application version: 1.0.0
- Distribution: GitHub Releases

[Download the Android APK](https://github.com/vlastomar/taskflow-react-native-vladimir-marinov/releases/download/v1.0.0/TaskFlow_Vladimir_Marinov-v1.0.0.apk)

## Author

**Vladimir Marinov**

SoftUni – React Native Final Exam Project, December 2026.

[GitHub Repository](https://github.com/vlastomar/taskflow-react-native-vladimir-marinov)