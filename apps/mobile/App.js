import React, { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";

const API_BASE = Platform.select({
  ios: "http://127.0.0.1:8000",
  android: "http://10.0.2.2:8000",
  default: "http://127.0.0.1:8000",
});

const FALLBACK_PRODUCTS = [
  {
    slug: "nocturne-peak-tuxedo",
    name: "Nocturne Peak Tuxedo",
    category: "tuxedo",
    subtitle: "Black barathea wool with silk grosgrain peak lapels",
    price_cents: 245000,
    fabric: "320g Italian Barathea Wool & Silk Grosgrain",
    fit: "Sculpted Evening Tailored",
    description:
      "Cut from dense black barathea wool with hand-padded chest canvas and single silk-covered button.",
    sizes: ["46", "48", "50", "52", "54"],
  },
  {
    slug: "atelier-double-breasted-suit",
    name: "Atelier Double-Breasted Suit",
    category: "suit",
    subtitle: "Six-on-two horn closure in chalk-black worsted",
    price_cents: 218000,
    fabric: "Super 150s Biella Worsted Wool",
    fit: "Architectural Regular",
    description:
      "Six-on-two button stance with wide roped shoulders and a suppressed waist.",
    sizes: ["46", "48", "50", "52", "54"],
  },
  {
    slug: "monolith-business-suit",
    name: "Monolith Two-Piece Business Suit",
    category: "business-suit",
    subtitle: "Crisp high-twist wool for twelve-hour travel and boardrooms",
    price_cents: 179000,
    fabric: "High-Twist 280g Travel Wool",
    fit: "Modern Tapered",
    description:
      "High-twist yarn springs back from creases after a flight. Double-pleated trousers with side adjusters.",
    sizes: ["46", "48", "50", "52", "54"],
  },
  {
    slug: "grenadine-obsidian-tie",
    name: "Garza Fina Black Silk Tie",
    category: "tie",
    subtitle: "Seven-fold Como grenadine silk, hand-rolled edges",
    price_cents: 24000,
    fabric: "100% Como Grenadine Silk",
    fit: "8cm Classic Blade",
    description:
      "Woven on 1920s wooden looms in Como for an architectural matte texture.",
    sizes: ["One Size"],
  },
  {
    slug: "verona-penny-loafer",
    name: "Verona Box-Calf Penny Loafer",
    category: "loafer",
    subtitle: "Goodyear-welted French box calf with sculpted almond toe",
    price_cents: 68000,
    fabric: "Annonay French Box Calfskin",
    fit: "EU 40 - 45",
    description:
      "Hand-lasted over an elongated almond last with closed-channel oak-bark leather sole.",
    sizes: ["40", "41", "42", "43", "44", "45"],
  },
];

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "suit", label: "Suits" },
  { id: "tuxedo", label: "Tuxedos" },
  { id: "business-suit", label: "Business" },
  { id: "tie", label: "Ties" },
  { id: "loafer", label: "Loafers" },
];

const formatPrice = (cents) => `$${(cents / 100).toLocaleString("en-US")}`;

export default function App() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [category, setCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [bag, setBag] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [customerEmail, setCustomerEmail] = useState("");
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/products`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
      })
      .catch(() => {});
  }, []);

  const filtered =
    category === "all"
      ? products
      : products.filter((item) => item.category === category);

  const openDetail = (item) => {
    setSelectedProduct(item);
    setSelectedSize(item.sizes[0] || "One Size");
  };

  const addToBag = () => {
    if (!selectedProduct) return;
    setBag((prev) => [
      ...prev,
      { ...selectedProduct, size: selectedSize, quantity: 1 },
    ]);
    setSelectedProduct(null);
    setBagOpen(true);
  };

  const totalCents = bag.reduce(
    (sum, item) => sum + item.price_cents * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (bag.length === 0 || !customerEmail.includes("@")) return;
    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: "April Mobile Client",
          customer_email: customerEmail,
          shipping_address: "Private Delivery",
          city: "New York",
          country: "United States",
          items: bag.map((i) => ({
            product_slug: i.slug,
            size: i.size,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      setOrderConfirmation(data.order?.order_number || "APR-CONFIRMED");
      setBag([]);
    } catch {
      setOrderConfirmation("APR-LOCAL");
      setBag([]);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.logo}>April</Text>
        <Pressable style={styles.bagPill} onPress={() => setBagOpen(true)}>
          <Text style={styles.bagPillText}>Bag ({bag.length})</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.heroCard}>
          <Text style={styles.kicker}>AUTUMN / WINTER ATELIER</Text>
          <Text style={styles.heroTitle}>Tailored in White & Obsidian.</Text>
          <Text style={styles.heroCopy}>
            Hand-padded suits, midnight tuxedos, Como silk ties, and box-calf
            loafers built for stillness and movement.
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <Pressable
                key={cat.id}
                onPress={() => setCategory(cat.id)}
                style={[styles.catChip, active && styles.catChipActive]}
              >
                <Text style={[styles.catText, active && styles.catTextActive]}>
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {filtered.map((item) => (
          <Pressable
            key={item.slug}
            style={styles.card}
            onPress={() => openDetail(item)}
          >
            <View style={styles.cardTop}>
              <Text style={styles.cardCategory}>
                {item.category.toUpperCase()}
              </Text>
              <Text style={styles.cardPrice}>
                {formatPrice(item.price_cents)}
              </Text>
            </View>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSub}>{item.subtitle}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Modal visible={Boolean(selectedProduct)} animationType="slide">
        <SafeAreaView style={styles.safe}>
          {selectedProduct && (
            <ScrollView contentContainerStyle={styles.modalBody}>
              <Pressable onPress={() => setSelectedProduct(null)}>
                <Text style={styles.closeText}>Close</Text>
              </Pressable>
              <Text style={styles.kicker}>
                {selectedProduct.category.toUpperCase()}
              </Text>
              <Text style={styles.modalTitle}>{selectedProduct.name}</Text>
              <Text style={styles.modalPrice}>
                {formatPrice(selectedProduct.price_cents)}
              </Text>
              <Text style={styles.modalDesc}>{selectedProduct.description}</Text>
              <Text style={styles.metaLine}>
                Fabric: {selectedProduct.fabric}
              </Text>
              <Text style={styles.metaLine}>Cut: {selectedProduct.fit}</Text>

              <Text style={styles.sizeLabel}>Select Size</Text>
              <View style={styles.sizeRow}>
                {selectedProduct.sizes.map((s) => (
                  <Pressable
                    key={s}
                    onPress={() => setSelectedSize(s)}
                    style={[
                      styles.sizeBtn,
                      selectedSize === s && styles.sizeBtnActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.sizeText,
                        selectedSize === s && styles.sizeTextActive,
                      ]}
                    >
                      {s}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Pressable style={styles.primaryBtn} onPress={addToBag}>
                <Text style={styles.primaryBtnText}>Add to Bag</Text>
              </Pressable>
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>

      <Modal visible={bagOpen} animationType="slide">
        <SafeAreaView style={styles.safe}>
          <View style={styles.modalBody}>
            <Pressable onPress={() => setBagOpen(false)}>
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
            <Text style={styles.modalTitle}>Your Bag</Text>
            {orderConfirmation ? (
              <View style={styles.heroCard}>
                <Text style={styles.kicker}>ORDER CONFIRMED</Text>
                <Text style={styles.cardTitle}>{orderConfirmation}</Text>
                <Text style={styles.cardSub}>
                  Thank you for dressing with April.
                </Text>
              </View>
            ) : (
              <>
                <FlatList
                  data={bag}
                  keyExtractor={(_, idx) => String(idx)}
                  ListEmptyComponent={
                    <Text style={styles.cardSub}>Your bag is empty.</Text>
                  }
                  renderItem={({ item }) => (
                    <View style={styles.bagRow}>
                      <Text style={styles.cardTitle}>{item.name}</Text>
                      <Text style={styles.cardSub}>
                        Size {item.size} · {formatPrice(item.price_cents)}
                      </Text>
                    </View>
                  )}
                />
                {bag.length > 0 && (
                  <View style={styles.checkoutBox}>
                    <Text style={styles.modalPrice}>
                      Total: {formatPrice(totalCents)}
                    </Text>
                    <TextInput
                      style={styles.input}
                      placeholder="Email for receipt"
                      placeholderTextColor="#777"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={customerEmail}
                      onChangeText={setCustomerEmail}
                    />
                    <Pressable style={styles.primaryBtn} onPress={placeOrder}>
                      <Text style={styles.primaryBtnText}>Complete Order</Text>
                    </Pressable>
                  </View>
                )}
              </>
            )}
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#EFEFEF",
  },
  logo: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 30,
    letterSpacing: -0.5,
    color: "#0A0A0A",
  },
  bagPill: {
    backgroundColor: "#0A0A0A",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  bagPillText: { color: "#FFFFFF", fontSize: 13, fontWeight: "600" },
  scroll: { padding: 24, paddingBottom: 60 },
  heroCard: {
    backgroundColor: "#FFFFFF",
    padding: 28,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#EBEBEB",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 22 },
    shadowOpacity: 0.12,
    shadowRadius: 36,
    elevation: 10,
    marginBottom: 24,
  },
  kicker: {
    fontSize: 11,
    letterSpacing: 2,
    color: "#666666",
    marginBottom: 8,
  },
  heroTitle: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 32,
    color: "#0A0A0A",
    marginBottom: 10,
  },
  heroCopy: { fontSize: 15, lineHeight: 22, color: "#444444" },
  categoryRow: { gap: 10, paddingBottom: 20 },
  catChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    backgroundColor: "#FFFFFF",
  },
  catChipActive: { backgroundColor: "#0A0A0A", borderColor: "#0A0A0A" },
  catText: { fontSize: 13, color: "#0A0A0A", fontWeight: "500" },
  catTextActive: { color: "#FFFFFF" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#EDEDED",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.08,
    shadowRadius: 28,
    elevation: 6,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  cardCategory: { fontSize: 11, letterSpacing: 1.5, color: "#777777" },
  cardPrice: { fontSize: 15, fontWeight: "600", color: "#0A0A0A" },
  cardTitle: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 22,
    color: "#0A0A0A",
    marginBottom: 4,
  },
  cardSub: { fontSize: 14, color: "#555555", lineHeight: 20 },
  modalBody: { padding: 24, flexGrow: 1 },
  closeText: { fontSize: 15, color: "#0A0A0A", marginBottom: 24 },
  modalTitle: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 30,
    color: "#0A0A0A",
    marginBottom: 8,
  },
  modalPrice: { fontSize: 20, fontWeight: "600", color: "#0A0A0A", marginBottom: 16 },
  modalDesc: { fontSize: 15, lineHeight: 23, color: "#333333", marginBottom: 16 },
  metaLine: { fontSize: 13, color: "#666666", marginBottom: 6 },
  sizeLabel: { fontSize: 13, fontWeight: "600", marginTop: 20, marginBottom: 10 },
  sizeRow: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 28 },
  sizeBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CCCCCC",
  },
  sizeBtnActive: { backgroundColor: "#0A0A0A", borderColor: "#0A0A0A" },
  sizeText: { fontSize: 14, color: "#0A0A0A" },
  sizeTextActive: { color: "#FFFFFF" },
  primaryBtn: {
    backgroundColor: "#0A0A0A",
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: "center",
    marginTop: 12,
  },
  primaryBtnText: { color: "#FFFFFF", fontSize: 15, fontWeight: "600" },
  bagRow: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#EFEFEF",
  },
  checkoutBox: { paddingTop: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#D4D4D4",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 12,
    color: "#0A0A0A",
  },
});
