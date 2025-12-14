<template>
<div v-if="open" class="overlay" @click.self="close">
  <div class="panel" role="dialog" aria-modal="true" aria-label="Search">
    <div class="top">
      <input
        ref="inputEl"
        v-model="query"
        class="input"
        placeholder="Search pages & actions…"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.enter.prevent="activateSelected"
        @keydown.esc.prevent="close"
      />
      <div class="hintline">
        <span class="kbd">↑</span><span class="kbd">↓</span>
        <span class="muted">navigate</span>
        <span class="dot">•</span>
        <span class="kbd">Enter</span>
        <span class="muted">open</span>
        <span class="dot">•</span>
        <span class="kbd">Esc</span>
        <span class="muted">close</span>
      </div>
    </div>

    <div v-if="results.length" class="results" role="listbox">
      <button
        v-for="(r, idx) in results"
        :key="r.id"
        class="row"
        :class="{ selected: idx === selectedIndex }"
        @mouseenter="selectedIndex = idx"
        @click="activate(r)"
        type="button"
      >
        <div class="left">
          <div class="title">{{ r.title }}</div>
          <div v-if="r.description" class="desc">{{ r.description }}</div>
        </div>
        <div class="right">
          <span class="badge">{{ r.type }}</span>
        </div>
      </button>
    </div>

    <div v-else class="empty">
      <div class="emptyTitle">No matches</div>
      <div class="emptySub">Try “reports”, “settings”, or “new report”.</div>
    </div>
  </div>
</div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { buildSearchIndex, type SearchItem } from "../search/searchIndex";
import { searchItems } from "../search/match";

const router = useRouter();

const open = ref(false);
const query = ref("");
const selectedIndex = ref(0);
const inputEl = ref<HTMLInputElement | null>(null);

const index = buildSearchIndex();

const results = computed(() => searchItems(index, query.value, 12));

watch(results, () => {
selectedIndex.value = 0;
});

function show() {
open.value = true;
query.value = "";
selectedIndex.value = 0;
nextTick(() => inputEl.value?.focus());
}

function close() {
open.value = false;
}

function move(delta: number) {
if (!results.value.length) return;
const n = results.value.length;
selectedIndex.value = (selectedIndex.value + delta + n) % n;
}

function activateSelected() {
const item = results.value[selectedIndex.value];
if (item) activate(item);
}

function activate(item: SearchItem) {
close();

if (item.type === "route") {
  router.push({ name: item.routeName, params: item.params ?? {} });
  return;
}

if (item.type === "action") {
  item.run();
  return;
}

if (item.type === "external") {
  window.open(item.href, "_blank", "noopener,noreferrer");
  return;
}
}

// Ctrl+K / Cmd+K handler (and allow "/" like many apps do)
function onKeydown(e: KeyboardEvent) {
const isPalette =
  ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") ||
  (e.key === "/" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement));

if (isPalette) {
  e.preventDefault();
  open.value ? close() : show();
}
}

onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<style scoped>
.overlay {
position: fixed;
inset: 0;
background: rgba(0, 0, 0, 0.55);
display: grid;
place-items: start center;
padding-top: 10vh;
z-index: 9999;
}

.panel {
width: min(760px, 94vw);
border-radius: 18px;
border: 1px solid var(--border);
background: linear-gradient(180deg, var(--panel) 0%, rgba(15, 23, 42, 0.88) 100%);
box-shadow: 0 22px 70px rgba(0, 0, 0, 0.5);
overflow: hidden;
}

.top {
padding: 14px;
border-bottom: 1px solid var(--border);
}

.input {
width: 100%;
border: 1px solid var(--border);
background: rgba(255, 255, 255, 0.04);
color: var(--text);
padding: 12px 12px;
border-radius: 14px;
outline: none;
font-size: 15px;
}

.hintline {
margin-top: 10px;
display: flex;
gap: 8px;
align-items: center;
flex-wrap: wrap;
color: var(--muted);
font-size: 12px;
}

.kbd {
font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
font-size: 12px;
padding: 2px 7px;
border-radius: 9px;
border: 1px solid var(--border);
background: rgba(255, 255, 255, 0.03);
color: rgba(229, 231, 235, 0.9);
}

.dot {
opacity: 0.45;
}

.muted {
opacity: 0.85;
}

.results {
max-height: 380px;
overflow: auto;
padding: 8px;
}

.row {
width: 100%;
display: flex;
justify-content: space-between;
gap: 12px;
padding: 12px 12px;
border-radius: 14px;
border: 1px solid transparent;
background: transparent;
color: inherit;
cursor: pointer;
text-align: left;
}

.row:hover {
background: rgba(255, 255, 255, 0.04);
}

.row.selected {
background: var(--accent);
border-color: var(--accent-strong);
}

.left {
min-width: 0;
}

.title {
font-weight: 700;
letter-spacing: 0.15px;
}

.desc {
margin-top: 4px;
font-size: 13px;
color: var(--muted);
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}

.badge {
font-size: 12px;
border: 1px solid var(--border);
padding: 4px 10px;
border-radius: 999px;
color: rgba(229, 231, 235, 0.85);
background: rgba(255, 255, 255, 0.03);
}

.empty {
padding: 22px 16px 26px;
}

.emptyTitle {
font-weight: 800;
}

.emptySub {
margin-top: 6px;
color: var(--muted);
font-size: 13px;
}
</style>
