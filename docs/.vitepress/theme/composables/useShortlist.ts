import { computed, ref } from 'vue';
import { getPlanById } from '../utils/data';

const STORAGE_KEY = 'tiziyouxuan_shortlist_v1';

export interface ShortlistItem {
  planId: string;
  note: string;
  addedAt: string;
}

const items = ref<ShortlistItem[]>([]);
const initialized = ref(false);

function loadFromStorage() {
  if (initialized.value || typeof window === 'undefined') return;
  initialized.value = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        items.value = parsed.filter(
          (x) => x && typeof x.planId === 'string' && getPlanById(x.planId)
        );
      }
    }
  } catch {
    items.value = [];
  }
}

function saveToStorage() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value));
  } catch {
    // ignore storage errors
  }
}

export function useShortlist() {
  loadFromStorage();

  const count = computed(() => items.value.length);

  function has(planId: string): boolean {
    return items.value.some((x) => x.planId === planId);
  }

  function add(planId: string) {
    loadFromStorage();
    if (!getPlanById(planId) || has(planId)) return;
    items.value.push({
      planId,
      note: '',
      addedAt: new Date().toISOString().slice(0, 10),
    });
    saveToStorage();
  }

  function remove(planId: string) {
    loadFromStorage();
    items.value = items.value.filter((x) => x.planId !== planId);
    saveToStorage();
  }

  function toggle(planId: string) {
    if (has(planId)) remove(planId);
    else add(planId);
  }

  function updateNote(planId: string, note: string) {
    const found = items.value.find((x) => x.planId === planId);
    if (found) {
      found.note = note;
      saveToStorage();
    }
  }

  function move(fromIdx: number, toIdx: number) {
    if (fromIdx < 0 || toIdx < 0 || fromIdx >= items.value.length || toIdx >= items.value.length) return;
    const [el] = items.value.splice(fromIdx, 1);
    items.value.splice(toIdx, 0, el);
    saveToStorage();
  }

  function clear() {
    items.value = [];
    saveToStorage();
  }

  return { items, count, has, add, remove, toggle, updateNote, move, clear };
}
