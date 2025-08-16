import {
  collection,
  doc,
  updateDoc,
  getDocs,
  deleteDoc,
  setDoc,
  getDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export const getCart = async (userId) => {
  const cartSnap = await getDocs(collection(db, "users", userId, "carts"));
  const cartItems = cartSnap.docs.map((doc) => ({ ...doc.data() }));
  // console.log("dữ liệu lấy được từ giỏ hàng trong firestore", cartItems);

  // const productIds = cartItems.map((item) => item.productId);
  // console.log("mảng id của product lấy từ carts", productIds);
  // const products = await getProductByIds(productIds);
  // console.log("thông tin chi tiết của từng sản phẩm trong giỏ hàng", products);

  // const cartWithProductInfo = cartItems.map((item) => {
  //   const product = products.find((p) => p.id === item.productId);
  //   return {
  //     ...item,
  //     product,
  //   };
  // });
  // console.log(
  //   "thông tin chi tiết của giỏ hàng lấy từ database",
  //   cartWithProductInfo
  // );

  // return cartWithProductInfo;
  return cartItems;
};
export const addToCart = async (userId, productId, qty) => {
  try {
    const cartItemRef = doc(db, `users/${userId}/carts`, productId);
    const itemSnap = await getDoc(cartItemRef);
    if (itemSnap.exists()) {
      const data = itemSnap.data();
      console.log("sản phẩm được thêm đã có trong giỏ hàng", data);

      const updateQty = qty ? (data.quantity += qty) : (data.quantity += 1);
      const updateData = { ...data, quantity: updateQty };
      await setDoc(cartItemRef, updateData);
      return updateData;
    } else {
      const newItem = {
        productId: productId,
        quantity: qty ? qty : 1,
      };
      console.log(
        "sản phẩm được thêm chưa có trong giỏ hàng, lưu mới",
        newItem
      );

      await setDoc(cartItemRef, newItem);
      return newItem;
    }
  } catch (error) {
    console.error("Lỗi trong khi thêm giỏ hàng", error.message);
  }
};

export const updateCartItem = async (userId, productId, newQuantity) => {
  const cartItemRef = doc(db, "users", userId, "carts", productId);
  await updateDoc(cartItemRef, { quantity: newQuantity });
  return { productId: productId, quantity: newQuantity };
};
export const deleteCartItem = async (userId, productId) => {
  const cartItemRef = doc(db, "users", userId, "carts", productId);
  const snap = await getDoc(cartItemRef);

  if (!snap.exists()) {
    throw new Error(`Sản phẩm ${productId} không tồn tại trong Firestore`);
  }

  await deleteDoc(cartItemRef);
  console.log("Xóa sản phẩm thành công:", productId);
};
//merge cart chưa đăng nhập vào cart đăng nhập
// export const syncCart = async (userId, localCart) => {
//   if (!userId || !localCart || localCart.length === 0) return;

//   try {
//     //lấy toàn bộ dữ liệu giỏ hàng của userId
//     const cartRef = collection(db, "users", userId, "carts");
//     const cartSnap = await getDocs(cartRef);
//     console.log("dữ liệu ở local cart", localCart);
//     console.log("id của người dùng", userId);

//     //chuyển dữ liệu cart của người dùng userId thành object

//     const firebaseCart = {};
//     cartSnap.forEach((docSnap) => {
//       firebaseCart[docSnap.id] = docSnap.data();
//     });

//     // tạo batch ghi
//     const batch = writeBatch(db);

//     // merge dữ liệu local cart vào firebase cart

//     localCart.forEach((item) => {
//       const existing = firebaseCart[item.productId];
//       const cartItemRef = doc(db, "users", userId, "carts", item.productId);

//       if (existing) {
//         batch.set(cartItemRef, {
//           ...existing,
//           quantity: existing.quantity + item.quantity,
//         });
//       } else {
//         batch.set(cartItemRef, {
//           productId: item.productId,
//           quantity: item.quantity,
//         });
//       }
//       console.log("Local cart item:", item);
//       console.log(
//         "productId type:",
//         typeof item.productId,
//         "value:",
//         item.productId
//       );
//     });

//     await batch.commit();
//     console.log("Đồng bộ giỏ hàng thành công");
//   } catch (error) {
//     console.error("Lỗi khi đồng bộ giỏ hàng: ", error.message);
//   }
// };
