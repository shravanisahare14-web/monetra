import axios from "axios";

const API =
  axios.create({
    baseURL:
      "http://localhost:5000/api/transactions",
  });

/* GET */
export const fetchTransactions =
  () => API.get("/");

/* CREATE */
export const createTransaction =
  (data) => API.post("/", data);

/* DELETE */
export const removeTransaction =
  (id) => API.delete(`/${id}`);