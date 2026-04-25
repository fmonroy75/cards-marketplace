import { defineStore } from 'pinia';
import { ref } from 'vue';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  type User as FirebaseUser 
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  query, 
  where, 
  getDocs 
} from 'firebase/firestore';
import { auth, db } from '../plugins/firebase';

export interface UserProfile {
  uid: string;
  nombre: string;
  apellido: string;
  nickname: string;
  telefono: string;
  mensaje_bienvenida: string;
  tipo_usuario: 'user' | 'superuser';
  email: string;
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<FirebaseUser | null>(null);
  const userProfile = ref<UserProfile | null>(null);
  const loading = ref(true);
  const error = ref<string | null>(null);

  // Inicializar observador de sesión
  const initAuth = () => {
    onAuthStateChanged(auth, async (currentUser) => {
      user.value = currentUser;
      if (currentUser) {
        await fetchUserProfile(currentUser.uid);
      } else {
        userProfile.value = null;
      }
      loading.value = false;
    });
  };

  const fetchUserProfile = async (uid: string) => {
    try {
      const docRef = doc(db, 'users', uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        userProfile.value = docSnap.data() as UserProfile;
      }
    } catch (err: any) {
      console.error("Error fetching user profile:", err);
    }
  };

  const checkNicknameExists = async (nickname: string): Promise<boolean> => {
    const q = query(collection(db, 'users'), where('nickname', '==', nickname));
    const querySnapshot = await getDocs(q);
    return !querySnapshot.empty;
  };

  const registerUser = async (email: string, password: string, profileData: Omit<UserProfile, 'uid' | 'email'>) => {
    error.value = null;
    loading.value = true;
    try {
      const nicknameExists = await checkNicknameExists(profileData.nickname);
      if (nicknameExists) {
        throw new Error('El nickname ya está en uso. Por favor, elige otro.');
      }

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser = userCredential.user;

      const newProfile: UserProfile = {
        uid: newUser.uid,
        email: email,
        ...profileData
      };

      await setDoc(doc(db, 'users', newUser.uid), newProfile);
      userProfile.value = newProfile;
      
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const loginUser = async (email: string, password: string) => {
    error.value = null;
    loading.value = true;
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const logoutUser = async () => {
    loading.value = true;
    try {
      await signOut(auth);
      userProfile.value = null;
      user.value = null;
    } catch (err: any) {
      console.error("Error signing out:", err);
    } finally {
      loading.value = false;
    }
  };

  return {
    user,
    userProfile,
    loading,
    error,
    initAuth,
    registerUser,
    loginUser,
    logoutUser,
    checkNicknameExists
  };
});
