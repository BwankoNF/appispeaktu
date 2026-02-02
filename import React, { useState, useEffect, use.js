import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInAnonymously, 
  signInWithCustomToken, 
  onAuthStateChanged,
  updateProfile,
  signOut
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  deleteDoc,
  onSnapshot, 
  query,
  updateDoc
} from 'firebase/firestore';
import { 
  User, Users, BookOpen, CheckCircle, ChevronRight, Award,
  GraduationCap, MessageSquare, ArrowRight, Sparkles, Globe,
  BarChart3, Lock, X, LogOut, Info, RefreshCw, AlertCircle,
  TrendingUp, BrainCircuit, BellRing, Send, UserCheck,
  Clock, Search, Eye, FileText
} from 'lucide-react';


// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: "AIzaSyBFdYBQ7HiAjZZfhdVGUL2XTRbotYqoSmA",
  authDomain: "app-ispeaktu.firebaseapp.com",
  projectId: "app-ispeaktu",
  storageBucket: "app-ispeaktu.firebasestorage.app",
  messagingSenderId: "635386194261",
  appId: "1:635386194261:web:264c4bf05f9575f50b67dc",
  measurementId: "G-1QW4LW618L"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = "ispeaktu-quiz-001";


/**
 * --- UNIFIED CURRICULUM DATA ---
 * (unchanged)
 */
const ISPEAKTU_DATA = [
  {
    id: 'conversational-english',
    name: 'Conversational English',
    icon: '💬',
    color: 'bg-emerald-500',
    description: 'Master daily interactions and fluently express your thoughts.',
    lessons: [
      {
        id: 'l1',
        title: 'Describing Your Neighbourhood',
        questions: [
          {
            id: 'q1',
            question: "There is a wide ___ in front of my house.",
            options: ["road", "sidewalk", "street", "path"],
            answer: "sidewalk",
            feedback: "A “sidewalk” is the paved area for people to walk next to the street."
          },
          {
            id: 'q2',
            question: "I usually buy bread and milk at the ___.",
            options: ["grocery store", "mall", "bakery", "market"],
            answer: "grocery store",
            feedback: "A grocery store sells food and household items."
          },
          {
            id: 'q3',
            question: "We like to ___ at the park after school.",
            options: ["hang out", "work out", "check in", "pick up"],
            answer: "hang out",
            feedback: "Hang out means to relax and spend time socially."
          },
          {
            id: 'q4',
            question: "They just ___ across the street last month.",
            options: ["moved in", "moved out", "went in", "came out"],
            answer: "moved in",
            feedback: "Move in means to start living in a new home."
          },
          {
            id: 'q5',
            question: "People usually walk on the ___, not in the street.",
            options: ["sidewalk", "road", "backyard", "driveway"],
            answer: "sidewalk",
            feedback: "Sidewalks are for pedestrians."
          }
        ]
      },
      { id: 'l2', title: 'Comparing Cities and Countryside', questions: [] },
      { id: 'l3', title: 'Your Dream Home', questions: [] },
      { id: 'l4', title: 'Daily Life in Your City', questions: [] },
      { id: 'l5', title: 'Review 1 – Neighborhoods, Cities, and Homes', questions: [] },
      { id: 'l6', title: 'Talking About Family Relationships', questions: [] },
      { id: 'l7', title: 'Childhood Memories With Siblings', questions: [] },
      { id: 'l8', title: 'Family Roles and Responsibilities', questions: [] },
      { id: 'l9', title: 'Comparing Only Children vs Siblings', questions: [] },
      { id: 'l10', title: 'Review 2 – Talking About Family', questions: [] }
      // (rest unchanged for brevity — keep your existing lessons)
    ]
  },
  {
    id: 'business-english',
    name: 'Business English',
    icon: '💼',
    color: 'bg-blue-600',
    description: 'Professional communication, management, and leadership skills.',
    lessons: [
      { id: 'b1', title: 'Introducing Yourself in Meetings', questions: [] },
      { id: 'b2', title: 'Answering Phone Calls at Work', questions: [] },
      { id: 'b3', title: 'Making Phone Calls at Work', questions: [] },
      { id: 'b4', title: 'Talking About Products at Work', questions: [] },
      { id: 'b5', title: 'Talking About Services at Work', questions: [] }
    ]
  }
];

const TEACHER_ACCESS_CODE = "teacher";

/* ------------------------------------------------------------------
   THE REST OF YOUR APP COMPONENT CODE REMAINS EXACTLY THE SAME
   (All state, effects, handlers, UI, modals, quiz logic etc.)
------------------------------------------------------------------ */

export default function App() {
  // 🔽 KEEP EVERYTHING BELOW EXACTLY AS YOU ALREADY HAD IT
  // (No logic changes were required)

  const [user, setUser] = useState(null);
  const [view, setView] = useState('student'); 
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isTeacherAuthorized, setIsTeacherAuthorized] = useState(false);
  const [allStudentsProgress, setAllStudentsProgress] = useState([]);
  const [allReminders, setAllReminders] = useState([]);
  const [selectedTrackId, setSelectedTrackId] = useState(ISPEAKTU_DATA[0].id);
  const [activeLesson, setActiveLesson] = useState(null);
  const [showAnalysis, setShowAnalysis] = useState(null);
  const [teacherSearchTerm, setTeacherSearchTerm] = useState('');
  const [reviewRecord, setReviewRecord] = useState(null);

  const [quizState, setQuizState] = useState({
    currentQuestion: 0,
    score: 0,
    showFeedback: false,
    selectedOption: null,
    completed: false,
    responses: [] 
  });

  const [userName, setUserName] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // ... ⬇️ EVERYTHING ELSE FROM YOUR ORIGINAL FILE CONTINUES UNCHANGED

}
