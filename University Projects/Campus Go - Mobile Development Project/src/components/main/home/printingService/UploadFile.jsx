import { FileText, Upload, X } from "lucide-react-native";
import { Pressable, Text, TextInput, View } from "react-native";
import { colors } from "../../../../colors";
import { styles } from "./styles";

export function UploadFile({
  documentName,
  setDocumentName,
  setDocumentError,
  handleUpload,
  documentError,
  uploadedDocument,
  removeDocument,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Document</Text>

      <Text style={styles.label}>Document Name</Text>

      <View style={styles.uploadRow}>
        <TextInput
          style={styles.documentInput}
          value={documentName}
          onChangeText={(value) => {
            setDocumentName(value);
            setDocumentError("");
          }}
          placeholder="e.g. Assignment.pdf"
          placeholderTextColor="#999999"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Pressable style={styles.uploadButton} onPress={handleUpload}>
          <Upload size={17} color="#FFFFFF" />
          <Text style={styles.uploadButtonText}>Upload</Text>
        </Pressable>
      </View>

      <Text style={styles.helperText}>
        Accepted formats: PDF, DOC, DOCX, PPT, PPTX
      </Text>

      {documentError ? <Text style={styles.error}>{documentError}</Text> : null}

      {uploadedDocument ? (
        <View style={styles.uploadedDocument}>
          <View style={styles.fileIcon}>
            <FileText size={22} color={colors.mainColor} />
          </View>

          <View style={styles.fileInfo}>
            <Text style={styles.fileName} numberOfLines={1}>
              {uploadedDocument.name}
            </Text>
            <Text style={styles.fileSize}>
              {uploadedDocument.size.toLocaleString()} KB
            </Text>
          </View>

          <Pressable style={styles.removeButton} onPress={removeDocument}>
            <X size={18} color="#D9534F" />
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}
