import {
  Text,
  Modal,
  SafeAreaView,
  StyleSheet,
  View,
  TextInput,
  Pressable,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from "react-native";
import React from "react";

export default function Formulario({ modalVisible, setModalVisible }) {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <SafeAreaView style={styles.container}>
              <ScrollView>
                <Text style={styles.titulo}>
                  Nueva <Text style={styles.tituloBold}>Cita</Text>
                </Text>

                <View style={styles.field}>
                  <Text style={styles.label}>Nombre Paciente</Text>
                  <TextInput style={styles.input} placeholder="Paciente" />
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Nombre Propietario</Text>
                  <TextInput style={styles.input} placeholder="Propietario" />
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Correo</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    keyboardType="email-address"
                  />
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Celular</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Celular"
                    keyboardType="phone-pad"
                  />
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Síntomas</Text>
                  <TextInput style={styles.input} placeholder="Síntomas" />
                </View>

                <Pressable
                  style={styles.btnCerrar}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.btnTextCerrar}>Cerrar</Text>
                </Pressable>
              </ScrollView>
            </SafeAreaView>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
  },
  container: {
    marginHorizontal: 20,
    padding: 20,
    backgroundColor: "#6D28D9",
    borderRadius: 10,
    maxHeight: "90%",
  },
  titulo: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: "600",
    color: "#FFF",
  },
  tituloBold: {
    fontWeight: "900",
    color: "#FFF",
  },
  field: {
    marginTop: 20,
  },
  label: {
    color: "#FFF",
    marginBottom: 10,
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  btnCerrar: {
    backgroundColor: "#4A21A1",
    padding: 15,
    marginTop: 30,
    borderRadius: 10,
  },
  btnTextCerrar: {
    textAlign: "center",
    color: "#FFF",
    fontSize: 20,
    fontWeight: "900",
    textTransform: "uppercase",
  },
});
