// =========================
// app/HomeScreen.tsx
// =========================

import React, { useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  LayoutChangeEvent,
  Linking,
  ScrollView as RNScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function HomeScreen() {
  const scrollRef = useRef<RNScrollView>(null);
  const [positions, setPositions] = useState<{ [key: string]: number }>({});

  function onLayoutSection(name: string) {
    return (e: LayoutChangeEvent) => {
      const y = e.nativeEvent.layout.y;
      setPositions((p) => ({ ...p, [name]: y }));
    };
  }

  function scrollTo(name: string) {
    const y = positions[name] ?? 0;
    scrollRef.current?.scrollTo({ y, animated: true });
  }

  async function openLink(url: string) {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) await Linking.openURL(url);
    } catch {}
  }

  return (
    <LinearGradient colors={["#06b6d4", "#22c55e", "#84cc16"]} style={{ flex: 1 }}>
      {/* NAVBAR */}
      <View style={styles.navbar}>
        <Text style={styles.brand}>Victor</Text>

        <View style={styles.navItems}>
          <TouchableOpacity onPress={() => scrollTo("home")}>
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => scrollTo("projects")}>
            <Text style={styles.navText}>Projetos</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => scrollTo("contact")}>
            <Text style={styles.navText}>Contato</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView ref={scrollRef} contentContainerStyle={styles.scrollContainer}>
        {/* HERO */}
        <View onLayout={onLayoutSection("home")} style={styles.heroWrap}>
          
          <Text style={styles.title}>Victor dos Santos</Text>
          <Text style={styles.subtitle}>Desenvolvedor Back-End</Text>

          <Text style={styles.lead}>
            Tenho 17 anos e estudo Desenvolvimento de Sistemas na ETEC Camargo Aranha.
            Crio aplicações modernas, seguras e eficientes.
          </Text>

          <TouchableOpacity style={styles.cta} onPress={() => scrollTo("projects")}>
            <Text style={styles.ctaText}>Ver Projetos</Text>
          </TouchableOpacity>
        </View>

        {/* SOBRE */}
        <View style={styles.card} onLayout={onLayoutSection("about")}>
          <Text style={styles.cardTitle}>Sobre Mim</Text>
          <Text style={styles.cardText}>
            Tenho 17 anos e estudo Desenvolvimento de Sistemas na ETEC Camargo Aranha.
            Crio aplicações modernas e eficientes.
          </Text>
        </View>

        {/* PROJETOS */}
        <View onLayout={onLayoutSection("projects")} style={{ width: "100%", gap: 16 }}>
          <Text style={styles.sectionTitle}>Projetos</Text>

          <TouchableOpacity
            style={styles.projectCard}
            onPress={() => openLink("https://github.com/victordsantos07/simpliza-tcc")}
          >
            <Image
              source={{ uri: "https://i.imgur.com/YZ8vF3h.png" }}
              style={styles.projectThumb}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.projectTitle}>Simpliza TCC</Text>
              <Text style={styles.projectDesc}>
                App para MEIs focado em sustentabilidade e controle financeiro.
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.projectCard}
            onPress={() => openLink("https://github.com/victordsantos07/lista-compras")}
          >
            <Image
              source={{ uri: "https://i.imgur.com/4AiXzf8.jpeg" }}
              style={styles.projectThumb}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.projectTitle}>Lista de Compras</Text>
              <Text style={styles.projectDesc}>
                Aplicativo para organização de compras e gastos.
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* HABILIDADES */}
        <View style={{ width: "100%", gap: 20 }}>
          <Text style={styles.sectionTitle}>Habilidades</Text>

          <View style={styles.skillsWrap}>
            {[
              "TypeScript",
              "JavaScript",
              "React",
              "Next.js",
              "Node.js",
              "HTML",
              "Firebase",
              "MySQL",
              "Python",
              "PHP",
            ].map((skill) => (
              <View key={skill} style={styles.skillBox}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* FORMAÇÃO */}
        <View style={{ width: "100%", gap: 8 }}>
          <Text style={styles.sectionTitle}>Formação</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Técnico em Desenvolvimento de Sistemas</Text>
            <Text style={styles.cardText}>2024 - 2025 • ETEC Camargo Aranha</Text>
          </View>
        </View>

        {/* CERTIFICADOS */}
        <View style={{ width: "100%", gap: 12 }}>
          <Text style={styles.sectionTitle}>Certificados</Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Introdução à Cibersegurança</Text>
            <Text style={styles.cardText}>2025</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Conceitos Básicos de Redes</Text>
            <Text style={styles.cardText}>2025</Text>
          </View>
        </View>

        {/* CONTATO */}
        <View onLayout={onLayoutSection("contact")} style={{ width: "100%", marginTop: 10, gap: 16 }}>
          <Text style={styles.sectionTitle}>Contato</Text>

          <View style={{ flexDirection: "row", justifyContent: "center", gap: 20 }}>
            <TouchableOpacity
              style={styles.contactBtn}
              onPress={() => openLink("https://github.com/victordsantos07")}
            >
              <Text style={styles.contactBtnText}>GitHub</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contactBtn}
              onPress={() => openLink("mailto:victordossantos1804@gmail.com")}
            >
              <Text style={styles.contactBtnText}>Email</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  navbar: {
    width: "100%",
    paddingVertical: 14,
    paddingHorizontal: 18,
    backgroundColor: "rgba(255,255,255,0.95)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    fontSize: 20,
    fontWeight: "800",
    color: "#000",
  },
  navItems: {
    flexDirection: "row",
    gap: 18,
  },
  navText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
  },
  scrollContainer: {
    padding: 20,
    alignItems: "center",
    gap: 28,
  },
  heroWrap: {
    alignItems: "center",
    marginTop: 8,
  },
  avatar: {
    display: "none",
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#000",
  },
  subtitle: {
    fontSize: 17,
    color: "#555",
    marginBottom: 10,
  },
  lead: {
    fontSize: 16,
    textAlign: "center",
    color: "#000",
    maxWidth: 330,
    marginTop: 10,
  },
  cta: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 20,
  },
  ctaText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#000",
    marginBottom: 14,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    width: "100%",
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  cardText: {
    fontSize: 14,
    color: "#555",
    marginTop: 6,
  },
  projectCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  projectThumb: {
    width: 180,
    height: 180,
    borderRadius: 12,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
    color: "#000",
  },
  projectDesc: {
    fontSize: 15,
    textAlign: "center",
    color: "#444",
  },
  skillsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  skillBox: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  skillText: {
    fontWeight: "bold",
    color: "#000",
  },
  contactBtn: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
  },
  contactBtnText: {
    fontWeight: "bold",
    color: "#000",
  },
});
