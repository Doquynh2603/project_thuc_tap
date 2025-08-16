import {
  collection,
  getDocs,
  query,
  where,
  documentId,
  doc,
  getDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export const getAllProducts = async () => {
  const products = await getDocs(collection(db, "products"));
  return products.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const getProductId = async (id) => {
  const ref = doc(db, "products", id);
  const snap = await getDoc(ref);
  return { id: snap.id, ...snap.data() };
};

const chunkArray = (arr, size) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
export const getProductByIds = async (ids) => {
  const chunks = chunkArray(ids, 10);
  const results = [];
  for (const chunk of chunks) {
    const q = query(
      collection(db, "products"),
      where(documentId(), "in", chunk)
    );
    const snap = await getDocs(q);
    snap.forEach((doc) => {
      results.push({ id: doc.id, ...doc.data() });
    });
  }
  console.log("Chi tiết sản phẩm lấy được từ database", results);

  return results;
};
