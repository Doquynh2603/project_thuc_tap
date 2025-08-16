import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

//lấy thông tin user từ firestore
export const getUserData = async (userId) => {
  const docRef = doc(db, "users", userId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const userData = docSnap.data();
    console.log("dữ liệu người dùng lấy được từ firestore", userData);

    return userData;
  } else {
    console.error("Lỗi");
    return null;
  }
};

export const getCurrentUser = async () => {
  const user = auth.currentUser;
  if (user) {
    const userData = await getUserData(user.uid);
    return { uid: user.uid, ...userData };
  }
  return null; // Không có ai đăng nhập
};

// đăng kí user mới

export const registerUser = async (email, password, fullname) => {
  const userCre = await createUserWithEmailAndPassword(auth, email, password);
  const uid = userCre.user.uid;
  console.log("Dữ liệu auth firestore trả về khi đăng kí:", userCre);
  //tạo document user
  await setDoc(doc(db, "users", uid), {
    uid,
    fullname,
    email,
  });
  return { uid, email, fullname };
};

//đăng nhập

export const loginUser = async (email, password) => {
  const userCre = await signInWithEmailAndPassword(auth, email, password);
  console.log("Dữ liệu auth firestore trả về khi đăng nhập:", userCre);
  const uid = userCre.user.uid;
  const userData = await getUserData(uid);
  return { uid, ...userData };
};

//đăng xuất

export const logoutUser = async () => {
  await signOut(auth);
};

//sửa thông tin người dùng

export const updateUserData = async (userId, data) => {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, data);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      console.log(userSnap.data());

      return { uid: userId, ...userSnap.data() };
    } else {
      throw new Error("Không tìm thấy user sau khi cập nhật");
    }
  } catch (error) {
    console.error("Lỗi khi cập nhật thông tin người dùng:", error);
    throw error;
  }
};
