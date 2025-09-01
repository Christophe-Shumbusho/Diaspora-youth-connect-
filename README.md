# Diaspora Youth Platform

A comprehensive web platform connecting Rwandan youth with diaspora professionals for mentorship, knowledge sharing, and career development opportunities.

## 🎯 Project Overview

This platform addresses the challenge of bridging the gap between educated Rwandan youth and diaspora professionals by providing:

- **Structured Mentorship**: 1-on-1 and group mentorship sessions
- **Knowledge Sharing Hub**: Resources, workshops, and expert Q&A
- **Career Readiness Ecosystem**: Job boards, internships, and career development tools

## ✨ Features

### Core Features

1. **Authentication System**
   - User registration with role selection (Youth/Diaspora)
   - Secure login/logout functionality
   - Profile management

2. **Mentorship Platform**
   - Browse mentors/mentees
   - Schedule mentorship sessions
   - Session management and tracking
   - Rating and review system

3. **Knowledge Hub**
   - Resource library (documents, videos, articles)
   - Expert Q&A forum
   - Workshop scheduling
   - Content upload for diaspora professionals

4. **Career Readiness**
   - Job board with filtering and search
   - Internship opportunities
   - Career development tools
   - Resume builder and interview practice

5. **User Profiles**
   - Comprehensive profile management
   - Skills and interests tracking
   - Activity statistics
   - Privacy settings

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd diaspora-youth-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup**
   - Create a new Firebase project
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Enable Storage
   - Update the Firebase configuration in `src/firebase/config.js`

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   │   ├── Login.js
│   │   └── Signup.js
│   └── layout/         # Layout components
│       ├── Navbar.js
│       └── Footer.js
├── contexts/
│   └── AuthContext.js  # Authentication context
├── firebase/
│   └── config.js       # Firebase configuration
├── pages/              # Main application pages
│   ├── Home.js
│   ├── Dashboard.js
│   ├── Mentorship.js
│   ├── KnowledgeHub.js
│   ├── CareerReadiness.js
│   └── Profile.js
├── App.js              # Main application component
└── index.js            # Application entry point
```

## 🎨 Technology Stack

- **Frontend**: React.js 18
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firestore
- **Storage**: Firebase Storage
- **Routing**: React Router v6
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 🔧 Configuration

### Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable the following services:
   - Authentication (Email/Password)
   - Firestore Database
   - Storage
4. Get your Firebase configuration and update `src/firebase/config.js`

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

## 📱 User Roles

### Youth Members
- Browse and connect with diaspora mentors
- Access knowledge resources
- Apply for jobs and internships
- Participate in workshops and Q&A sessions

### Diaspora Professionals
- Create mentor profiles
- Share knowledge resources
- Post job opportunities
- Conduct mentorship sessions
- Answer questions in the Q&A forum

## 🎯 Key Features in Detail

### 1. Mentorship System
- **Smart Matching**: Algorithm-based mentor-mentee matching
- **Session Scheduling**: Calendar integration for booking sessions
- **Progress Tracking**: Monitor mentorship progress and outcomes
- **Feedback System**: Rate and review mentorship experiences

### 2. Knowledge Hub
- **Resource Library**: Upload and share educational content
- **Expert Q&A**: Ask questions and get answers from professionals
- **Workshop Platform**: Schedule and attend live workshops
- **Content Categories**: Organized by topics and skill levels

### 3. Career Development
- **Job Board**: Browse opportunities from diaspora companies
- **Internship Exchange**: Connect with global internship opportunities
- **Career Tools**: Resume builder, interview practice, skills assessment
- **Networking**: Connect with professionals in your field

## 🔒 Security Features

- Firebase Authentication for secure user management
- Protected routes for authenticated users
- Input validation and sanitization
- Secure file uploads with Firebase Storage
- Role-based access control

## 📊 Data Structure

### User Profile
```javascript
{
  uid: string,
  email: string,
  fullName: string,
  userType: 'youth' | 'diaspora',
  location: string,
  bio: string,
  skills: string[],
  interests: string[],
  createdAt: timestamp,
  isProfileComplete: boolean
}
```

### Mentorship Session
```javascript
{
  id: string,
  mentorId: string,
  menteeId: string,
  title: string,
  date: timestamp,
  duration: number,
  type: '1-on-1' | 'group',
  status: 'scheduled' | 'completed' | 'cancelled'
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init`
4. Deploy: `firebase deploy`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Email: support@diasporayouth.rw
- Documentation: [Link to documentation]
- Issues: [GitHub Issues]

## 🎉 Acknowledgments

- Code2Unlock Hackathon organizers
- Firebase team for the excellent platform
- React and Tailwind CSS communities
- All contributors and mentors

---

**Built with ❤️ for the Rwandan youth community**
