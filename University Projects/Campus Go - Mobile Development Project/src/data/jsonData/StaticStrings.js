import { getAll } from "../util/jsonStorageManager.js";

export async function getAllDeliverySlots() {
  return await getAll("breakSlots");
}

export async function getAllStoreCategories() {
  const cats = await getAll("storeCategories");
  return cats?.map((cat) => cat.name) ?? [];
}

export async function getRandomCourier() {
  const couriers = await getAll("couriers");

  return couriers[Math.floor(Math.random() * couriers?.length)]?.name;
}

export async function getAllFaculties() {
  const facs = await getAll("faculties");
  return facs?.map((faculty) => faculty.name) ?? [];
}

export async function getAllBuildings() {
  const buildings = await getAll("buildings");
  return buildings?.map((building) => building.name) ?? [];
}

export async function getNextDeliverySlot() {
  const slots = await getAllDeliverySlots();
  if (!slots || slots?.length === 0) return null;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const sortedSlots = [...slots].sort((a, b) => {
    const [aHours, aMinutes] = a.start.split(":").map(Number);
    const [bHours, bMinutes] = b.start.split(":").map(Number);

    return aHours * 60 + aMinutes - (bHours * 60 + bMinutes);
  });

  const nextSlot = sortedSlots.find((slot) => {
    const [hours, minutes] = slot.start.split(":").map(Number);
    return hours * 60 + minutes > currentMinutes;
  });

  return nextSlot || null;
}

export async function getAvailableDeliverySlots(preparationTime) {
  const slots = await getAllDeliverySlots();

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  return slots
    .map((slot) => {
      const [startHours, startMinutes] = slot.start.split(":").map(Number);

      const start = startHours * 60 + startMinutes;

      const insufficientPreparationTime =
        start - currentMinutes < preparationTime;

      return {
        ...slot,
        disabled: insufficientPreparationTime,
      };
    })
    .sort((a, b) => a.disabled - b.disabled || a.start.localeCompare(b.start));
}
