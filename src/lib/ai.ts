import { initializeApp, getApp, getApps } from "firebase/app";
import { getAI, getGenerativeModel } from "firebase/ai";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDwHpx0iW8qQ7OYYq5flJQn4AfLHEiFm5c",
  authDomain: "studio-5842299701-6bbd7.firebaseapp.com",
  projectId: "studio-5842299701-6bbd7",
  storageBucket: "studio-5842299701-6bbd7.firebasestorage.app",
  messagingSenderId: "609929710326",
  appId: "1:609929710326:web:d6937c899485c3ef533ad7"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const ai = getAI(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export const getCloudFaceModel = () => getGenerativeModel(ai, { 
  model: 'gemini-2.5-flash-lite' 
});