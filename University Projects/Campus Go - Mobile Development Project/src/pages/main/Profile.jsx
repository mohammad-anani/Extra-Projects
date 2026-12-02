import { useEffect, useState } from "react";
import { Alert, FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LocationsCard } from "../../components/main/profile/LocationsCard.jsx";
import { Transaction } from "../../components/main/profile/Transaction.jsx";
import { TransactionsHeader } from "../../components/main/profile/TransactionsHeader.jsx";
import { ViewEditProfileCard } from "../../components/main/profile/ViewEditProfileCard.jsx";
import { WalletCard } from "../../components/main/profile/WalletCard.jsx";
import { styles } from "../../components/main/profile/styles.jsx";
import { removeRememberMe } from "../../data/asyncStorageData/RememberMe.js";
import { getAllFaculties } from "../../data/jsonData/StaticStrings.js";
import { useUser } from "../../util/UserContext.jsx";
import useFetch from "../../util/useFetch.jsx";

export default function Profile() {
  const { user, setUser } = useUser();
  const [editing, setEditing] = useState(false);
  const [submittingEdit, setSubmittingEdit] = useState(false);
  const [topUping, setTopUping] = useState(false);

  const [name, setName] = useState(user.name ?? "");
  const [nameError, setNameError] = useState("");

  const [faculty, setFaculty] = useState(user.faculty ?? "");
  const [facultyError, setFacultyError] = useState("");

  const [phone, setPhone] = useState(user.phone ?? "");
  const [phoneError, setPhoneError] = useState("");

  const faculties = useFetch(getAllFaculties) ?? [];

  const [topUpAmount, setTopUpAmount] = useState("");
  const [topUpError, setTopUpError] = useState("");

  const orders = user.orders;
  const deposits = user.deposits;

  const locations = orders.map((o) => o.delivery);

  const walletOrders = orders
    .filter(
      (order) =>
        String(order.payment?.paymentMethod ?? "").toLowerCase() === "wallet" &&
        order.status !== "Cancelled",
    )
    .map((order) => ({
      id: `order-${order.id}`,
      title: order.store?.name ?? "Order",
      date: order.date,
      amount: -Number(order.payment?.total ?? 0),
      status: order.status ?? "Order",
    }));

  const depositTransactions = deposits.map((deposit, index) => ({
    id: `deposit-${index}-${deposit.date}`,
    title: "Wallet Top-up",
    date: deposit.date,
    amount: Number(deposit.amount),
    status: "Deposit",
  }));

  const transactions = [...walletOrders, ...depositTransactions].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setName(user.name ?? "");
    setFaculty(user.faculty ?? "");
    setPhone(user.phone ?? "");
  }, [user]);

  function cancelEditing() {
    setName(user.name ?? "");
    setFaculty(user.faculty ?? "");
    setPhone(user.phone ?? "");

    setNameError("");
    setFacultyError("");
    setPhoneError("");

    setEditing(false);
  }

  async function handleSaveProfile() {
    setSubmittingEdit(true);
    const validName = name.trim() && name.trim().split(/\s+/)?.length >= 2;
    const validFaculty = Boolean(faculty);
    const validPhone = Boolean(phone.trim());

    setNameError(validName ? "" : "Enter your first and last name");
    setFacultyError(validFaculty ? "" : "Faculty is required");
    setPhoneError(validPhone ? "" : "Phone number is required");

    if (!validName || !validFaculty || !validPhone) {
      setSubmittingEdit(false);

      return;
    }

    await setUser({
      ...user,
      name: name.trim(),
      faculty,
      phone: phone.trim(),
    });
    setSubmittingEdit(false);

    setEditing(false);
  }

  async function handleTopUp() {
    setTopUping(true);

    const amount = Number(topUpAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      setTopUpError("Enter a valid amount");
      setTopUping(false);

      return;
    }

    if (amount > 1000) {
      setTopUpError("Maximum top-up is $1,000");
      setTopUping(false);

      return;
    }

    setTopUpError("");

    await setUser({
      ...user,
      wallet: user.wallet + amount,
      deposits: [...user.deposits, { amount, date: new Date().toISOString() }],
    });

    setTopUping(false);
    setTopUpAmount("");
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <FlatList
        data={transactions}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <Transaction item={item} />}
        ListHeaderComponent={
          <View>
            <Text style={styles.screenTitle}>My Profile</Text>

            <ViewEditProfileCard
              editing={editing}
              submittingEdit={submittingEdit}
              setEditing={setEditing}
              user={user}
              name={name}
              setName={setName}
              nameError={nameError}
              faculty={faculty}
              setFaculty={setFaculty}
              facultyError={facultyError}
              phone={phone}
              setPhone={setPhone}
              phoneError={phoneError}
              faculties={faculties}
              handleSaveProfile={handleSaveProfile}
              cancelEditing={cancelEditing}
            />

            <LocationsCard locations={locations} />

            <WalletCard
              walletBalance={user.wallet}
              topUping={topUping}
              topUpAmount={topUpAmount}
              setTopUpAmount={setTopUpAmount}
              handleTopUp={handleTopUp}
              topUpError={topUpError}
            />

            <TransactionsHeader />
          </View>
        }
        ListEmptyComponent={
          <>
            <Text style={styles.emptyText}>No wallet transactions yet.</Text>
            <Pressable
              onPress={() =>
                Alert.alert("Logout", "Are you sure you want to log out?", [
                  {
                    text: "Cancel",
                    style: "cancel",
                  },
                  {
                    text: "Logout",
                    style: "destructive",
                    onPress: () => setUser(null, false),
                  },
                ])
              }
              style={{
                backgroundColor: "#D32F2F",
                padding: 12,
                borderRadius: 8,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "white", fontWeight: "600" }}>Logout</Text>
            </Pressable>
          </>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          transactions.length && (
            <Pressable
              onPress={() =>
                Alert.alert("Logout", "Are you sure you want to log out?", [
                  {
                    text: "Cancel",
                    style: "cancel",
                  },
                  {
                    text: "Logout",
                    style: "destructive",
                    onPress: async () => {
                      await removeRememberMe();
                      setUser(null);
                    },
                  },
                ])
              }
              style={{
                backgroundColor: "#D32F2F",
                padding: 12,
                borderRadius: 8,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "white", fontWeight: "600" }}>Logout</Text>
            </Pressable>
          )
        }
      />
    </SafeAreaView>
  );
}
