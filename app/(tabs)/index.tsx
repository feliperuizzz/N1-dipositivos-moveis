import React, { useEffect, useState } from "react";
import { StyleSheet, ActivityIndicator, Button } from "react-native";
import { Text, View } from "@/components/Themed";
import axios from "axios";

export default function TabOneScreen() {
  const [conselho, setConselho] = useState("");
  const [carregando, SetCarregando] = useState(true);

  const Buscar = async () => {
    SetCarregando(true);
    try {
      const response = await axios.get("https://api.adviceslip.com/advice");
      setConselho(response.data.slip.advice);
    } catch (error) {
      console.error("erro ao buscar conselho:", error);
      setConselho(
        "Nao foi possivel carregar um conselho agora, tente novamente mais tarde"
      );
    } finally {
      SetCarregando(false);
    }
  };

  useEffect(() => {
    Buscar();
  }, []);

  return (
    <View style={styles.tela}>
      <Text style={styles.title}>Conselho do dia:</Text>

      {carregando ? (
        <ActivityIndicator size="large" color="#800080" />
      ) : (
        <Text style={styles.conselhoFrase}>{conselho}</Text>
      )}

      <View style={styles.botao}>
        <Button title="Gerar novo conselho" onPress={Buscar} color="#800080" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#d8b1d4",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 25,
  },
  conselhoFrase: {
    fontSize: 20,
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 25,
  },
  botao: {
    marginTop: 10,
    width: "60%",
  },
});
