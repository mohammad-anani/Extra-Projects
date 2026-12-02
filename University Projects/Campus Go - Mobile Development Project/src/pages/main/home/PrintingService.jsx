import { useState } from "react";
import { Alert, Pressable, ScrollView, Text } from "react-native";

import { useRoute } from "@react-navigation/native";

import { SafeAreaView } from "react-native-safe-area-context";
import { FormHeader } from "../../../components/main/home/printingService/FormHeader";
import { PrintingCustomization } from "../../../components/main/home/printingService/PrintingCustomization";
import { styles } from "../../../components/main/home/printingService/styles";
import { Summary } from "../../../components/main/home/printingService/Summary";
import { UploadFile } from "../../../components/main/home/printingService/UploadFile";
import { StoreDetails } from "../../../components/main/home/storeMenu/StoreDetails";
import { getIsOpen } from "../../../data/jsonData/Store";
import {
  addToPrintingCart,
  PRINTING_PRICES,
} from "../../../data/util/cartManager";
import { useUser } from "../../../util/UserContext";

const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx", "ppt", "pptx"];

export default function PrintingService({ navigation }) {
  const { user, setUser, loading, setLoading } = useUser();
  console.log(JSON.stringify(user));
  const {
    params: { state: office },
  } = useRoute();

  const isOpen = getIsOpen(office);

  const [documentName, setDocumentName] = useState("");
  const [uploadedDocument, setUploadedDocument] = useState(null);

  const [pages, setPages] = useState("1");
  const [copies, setCopies] = useState("1");
  const [printColor, setPrintColor] = useState("bw");
  const [sides, setSides] = useState("single");
  const [binding, setBinding] = useState("none");

  const [documentError, setDocumentError] = useState("");
  const [pagesError, setPagesError] = useState("");
  const [copiesError, setCopiesError] = useState("");

  const totalPages = (Number(pages) || 0) * (Number(copies) || 0);
  const pricePerPage = PRINTING_PRICES[printColor];
  const bindingPrice = binding === "spiral" ? PRINTING_PRICES.spiral : 0;

  const totalPrice =
    totalPages * pricePerPage + bindingPrice * (Number(copies) || 0);

  function handleUpload() {
    const trimmedName = documentName.trim();

    if (!trimmedName) {
      setDocumentError("Enter a document name");
      return;
    }

    const extension = trimmedName.split(".").pop().toLowerCase();

    if (!trimmedName.includes(".") || !ALLOWED_EXTENSIONS.includes(extension)) {
      setDocumentError("Use a valid extension: PDF, DOC, DOCX, PPT, or PPTX");
      return;
    }

    setDocumentError("");

    const fileSize = Math.floor(Math.random() * 4900) + 100;

    setUploadedDocument({
      name: trimmedName,
      size: fileSize,
    });

    setDocumentName("");
  }

  function removeDocument() {
    setUploadedDocument(null);
  }

  function addItem(cart) {
    return addToPrintingCart(
      cart,
      uploadedDocument.name,
      Number(pages),
      Number(copies),
      printColor,
      sides,
      binding,
    );
  }
  async function handleSubmit() {
    setLoading(true);

    const pageCount = Number(pages.trim());
    const copyCount = Number(copies.trim());
    const totalPages = pageCount * copyCount;

    if (!uploadedDocument) {
      setDocumentError("Upload a document first");
      setLoading(false);
      return;
    }

    if (!Number.isInteger(totalPages) || totalPages <= 0 || totalPages > 200) {
      setPagesError(
        "Total Number of Pages (pages x copies) must be between 1 and 200",
      );

      setCopiesError(
        "Total Number of Pages (pages x copies) must be between 1 and 200",
      );
      setLoading(false);

      return;
    }

    setPagesError("");
    setCopiesError("");

    if (!isOpen) {
      setLoading(false);
      Alert.alert(
        "Printing Office Closed",
        "You cannot place an order while the office is closed.",
      );
      return;
    }

    await setUser({ ...user, printingCart: addItem(user.printingCart) });

    setUploadedDocument(null);
    setPages("1");
    setCopies("1");
    setPrintColor("bw");
    setSides("single");
    setBinding("none");
    setLoading(false);
    navigation.navigate("Main", {
      screen: "CartTab",
      params: {
        screen: "PrintingCart",
        initial: false,
      },
    });
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <FormHeader />
        <StoreDetails store={office} isOpen={isOpen} />

        <UploadFile
          documentName={documentName}
          setDocumentName={setDocumentName}
          setDocumentError={setDocumentError}
          handleUpload={handleUpload}
          documentError={documentError}
          uploadedDocument={uploadedDocument}
          removeDocument={removeDocument}
        />

        <PrintingCustomization
          pages={pages}
          setPages={setPages}
          setPagesError={setPagesError}
          pagesError={pagesError}
          copies={copies}
          setCopies={setCopies}
          setCopiesError={setCopiesError}
          copiesError={copiesError}
          printColor={printColor}
          setPrintColor={setPrintColor}
          sides={sides}
          setSides={setSides}
          binding={binding}
          setBinding={setBinding}
        />

        <Summary
          pricePerPage={pricePerPage}
          totalPages={totalPages}
          bindingPrice={bindingPrice}
          copies={copies}
          totalPrice={totalPrice}
        />

        <Pressable
          style={[styles.submitButton, !isOpen && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={!isOpen || loading}
        >
          <Text style={styles.submitButtonText}>
            {loading
              ? "Adding..."
              : isOpen
                ? "Add Printing Job to Cart"
                : "Office Currently Closed"}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
