import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import dayjs from "dayjs";
import { getProductByIds } from "./productService";
export const getOrder = async (userId) => {
  const orderSnap = await getDocs(collection(db, "users", userId, "orders"));
  const orders = orderSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  const ordersDetails = await Promise.all(
    orders.map(async (order) => {
      const productIds = order.products.map((p) => p.productId);
      const products = await getProductByIds(productIds);

      const orderWithProductInfo = order.products.map((p) => {
        const product = products.find((prod) => prod.id === p.productId);
        return {
          ...product,
          qty: p.qty,
        };
      });
      return {
        ...order,
        products: orderWithProductInfo,
        createAt: dayjs(order.createAt.toDate()).format("DD/MM/YYYY"),
      };
    })
  );
  return ordersDetails;
};

export const createOrder = async (userId, orderData) => {
  const docRef = await addDoc(collection(db, "users", userId, "orders"), {
    ...orderData,
    createAt: serverTimestamp(),
  });
  return docRef.id;
};

export const updateOrder = async (userId, order, status) => {
  const orderRef = doc(db, "users", userId, "orders", order.id);
  await updateDoc(orderRef, { status: status });
  const updateOrder = await getDoc(orderRef);
  console.log(updateOrder.data());
  return { id: updateOrder.id, ...updateOrder.data() };
};
