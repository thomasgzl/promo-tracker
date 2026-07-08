import { ref, computed } from "vue";
import { fetchPromos, savePromos } from "../services/supabase";
import { enrichItem } from "../utils/promoCalc";

const STORAGE_KEY = "promotracker-v3";

// État module-level : partagé par tous les composants qui appellent
// usePromoStore(), façon "store" léger sans dépendance externe.
const items = ref([]);
const editingId = ref(null);
const filter = ref("all");
const tab = ref("active");
const syncStatus = ref("loading");
const lastUpdate = ref(null);

let saveTimer = null;

function setSyncStatus(s) {
  syncStatus.value = s;
}

async function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value));
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    setSyncStatus("saving");
    try {
      await savePromos(items.value);
      setSyncStatus("ok");
    } catch (e) {
      console.warn("persist", e);
      setSyncStatus("error");
    }
  }, 800);
  lastUpdate.value = new Date();
}

async function init() {
  setSyncStatus("loading");
  const remote = await fetchPromos();
  if (remote !== null) {
    items.value = remote;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value));
    setSyncStatus("ok");
  } else {
    items.value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    setSyncStatus("error");
  }
}

const enrichedItems = computed(() => items.value.map(enrichItem));

const activeItems = computed(() =>
  enrichedItems.value.filter((i) => i.status !== "rembourse"),
);
const archiveItems = computed(() =>
  enrichedItems.value.filter((i) => i.status === "rembourse"),
);
const filteredActiveItems = computed(() =>
  filter.value === "all"
    ? activeItems.value
    : activeItems.value.filter((i) => i.status === filter.value),
);
const editingItem = computed(
  () =>
    enrichedItems.value.find((i) => i.id === editingId.value) || null,
);

const stats = computed(() => {
  const list = enrichedItems.value;
  const total = list.length;
  const depense = list.reduce(
    (s, i) => s + (i.promoPrice != null ? i.promoPrice : i.normal || 0),
    0,
  );
  const rembourse = list
    .filter((i) => i.status === "rembourse")
    .reduce((s, i) => s + (i.cashbackTotal || 0), 0);
  const enCours = list
    .filter((i) => i.status === "remboursement" || i.status === "demande")
    .reduce((s, i) => s + (i.cashbackTotal || 0), 0);
  const eco = list.reduce(
    (s, i) =>
      s +
      (i.normal || 0) -
      (i.netFinal != null ? i.netFinal : i.normal || 0) +
      (i.gainTotal || 0),
    0,
  );
  const withNormal = list.filter((i) => i.normal > 0);
  const avgPct = withNormal.length
    ? Math.round(
        withNormal.reduce((s, i) => {
          const saved =
            (i.normal || 0) -
            (i.netFinal != null ? i.netFinal : i.normal || 0) +
            (i.gainTotal || 0);
          return s + (saved / i.normal) * 100;
        }, 0) / withNormal.length,
      )
    : 0;
  return {
    total,
    depense,
    rembourse,
    enCours,
    net: Math.max(0, eco),
    avgPct,
  };
});

function addItem(payload) {
  items.value.unshift({
    id: Date.now(),
    product: payload.product,
    normal: payload.normal,
    note: payload.note || "",
    carrefourReduc: payload.carrefourReduc,
    applis: payload.applis,
    status: "a-acheter",
    addedAt: new Date().toLocaleDateString("fr-FR"),
  });
  persist();
}

function updateItem(id, payload) {
  const idx = items.value.findIndex((i) => i.id === id);
  if (idx < 0) return;
  items.value[idx] = {
    ...items.value[idx],
    product: payload.product,
    normal: payload.normal,
    note: payload.note || "",
    carrefourReduc: payload.carrefourReduc,
    applis: payload.applis,
  };
  editingId.value = null;
  persist();
}

function deleteItem(id) {
  items.value = items.value.filter((i) => i.id !== id);
  if (editingId.value === id) editingId.value = null;
  persist();
}

function setStatus(id, status) {
  const item = items.value.find((i) => i.id === id);
  if (item) {
    item.status = status;
    persist();
  }
}

function unarchive(id) {
  const item = items.value.find((i) => i.id === id);
  if (item) {
    item.status = "remboursement";
    persist();
  }
}

function startEdit(id) {
  editingId.value = id;
}

function cancelEdit() {
  editingId.value = null;
}

function setFilter(f) {
  filter.value = f;
}

function setTab(t) {
  tab.value = t;
}

export function usePromoStore() {
  return {
    items,
    editingId,
    editingItem,
    filter,
    tab,
    syncStatus,
    lastUpdate,
    enrichedItems,
    activeItems,
    archiveItems,
    filteredActiveItems,
    stats,
    init,
    addItem,
    updateItem,
    deleteItem,
    setStatus,
    unarchive,
    startEdit,
    cancelEdit,
    setFilter,
    setTab,
  };
}
