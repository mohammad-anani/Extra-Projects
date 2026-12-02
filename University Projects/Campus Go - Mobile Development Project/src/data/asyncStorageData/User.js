import {
  add,
  getAll,
  getByID,
  idExists,
  updateByID,
} from "../util/asyncStorageManager.js";

import { hashPassword, verifyPassword } from "../util/passwordManager.js";

const tableName = "users";

export async function getUserByID(id) {
  return await getByID(tableName, id);
}

export async function addUser(userData) {
  const userToSave = {
    id: -1,
    wallet: 0,
    name: "",
    universityId: "",
    faculty: "",
    phone: "",
    ...userData,
    email: `${userData.universityId}@ua.edu.lb`,
    password: await hashPassword(userData.password),
    cart: { store: { id: -1 }, items: [] },
    printingCart: { items: [] },
    orders: [],
    deposits: [],
  };

  const newID = await add(tableName, userToSave);

  return { ...userToSave, id: newID };
}

export async function userExistsByEmail(email) {
  return await idExists(tableName, email, "email");
}

export async function userExistsByUniversityId(universityId) {
  return await idExists(tableName, universityId, "universityId");
}

export async function findUserByEmailAndPassword(email, password) {
  const filtered = await getAll(tableName, [["email", email]]);

  if (!filtered || filtered?.length !== 1) return null;

  const user = filtered[0];

  const passwordVerified = await verifyPassword(password, user.password);

  if (!passwordVerified) return null;

  return user;
}

export async function updateUser(user) {
  return await updateByID(tableName, user);
}

// User Schema
const emptyUser = {
  id: -1,
  name: "",
  email: "",
  password: "",
  universityId: "",
  faculty: "",
  wallet: 0,
  phone: "",
  cart: {
    store: {
      id: -1,
      name: "",
      category: "",
      image: "",
      description: "",
      openFrom: "",
      openTo: "",
      averagePreparationTime: 0,
    },
    items: [
      {
        configurationKey: "",
        product: {
          id: -1,
          name: "",
          description: "",
          price: 0,
          image: "",
          category: "",
          stock: 0,
        },
        quantity: 0,
        size: null,
        extras: [],
        unitPrice: 0,
      },
    ],
  },
  printingCart: {
    items: [
      {
        id: -1,
        documentName: "",
        pages: 0,
        copies: 0,
        color: "",
        sides: "",
        binding: "",
        pricePerPage: 0,
        bindingPrice: 0,
        totalPrice: 0,
      },
    ],
  },
  deposits: [
    {
      id: -1,
      amount: 0,
      date: "",
    },
  ],
  orders: [
    {
      id: -1,
      date: "",
      store: {},
      delivery: {
        building: "",
        room: "",
        deliverySlot: { start: "", end: "" },
        courierName: "",
      },
      items: [],
      payment: {
        total: 0,
        paymentMethod: "",
      },
      status: "",
      feedback: {
        rating: 0,
        comment: "",
      },
    },
  ],
};
