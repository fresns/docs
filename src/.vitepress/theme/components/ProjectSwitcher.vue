<script setup lang="ts">
import { computed, ref, useId, useTemplateRef, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

// To add a project: create its directories with a config.mts, then list it here for each language
const locales = {
  root: {
    label: 'Switch docs',
    placeholder: 'All Docs',
    projects: [
      { text: 'Extensions', link: '/extensions/' },
      { text: 'Clients', link: '/clients/' },
    ],
  },
  'zh-hans': {
    label: '切换文档',
    placeholder: '全部文档',
    projects: [
      { text: '扩展插件', link: '/zh-hans/extensions/' },
      { text: '客户端', link: '/zh-hans/clients/' },
    ],
  },
}

const route = useRoute()
const { localeIndex, page } = useData()

const locale = computed(() => locales[localeIndex.value as keyof typeof locales] ?? locales.root)
const current = computed(() => locale.value.projects.find(({ link }) => `/${page.value.relativePath}`.startsWith(link)))

const open = ref(false)
const menuId = useId()
const root = useTemplateRef<HTMLElement>('root')
const button = useTemplateRef<HTMLElement>('button')

watch(() => route.path, () => { open.value = false })

// Hover is for mouse only: on touch, pointerenter fires right before click and would toggle the menu back off
function onHover(event: PointerEvent, value: boolean) {
  if (event.pointerType === 'mouse') open.value = value
}

// With a mouse the menu is already open by the time of the click, so only touch and keyboard toggle it
function onClick(event: MouseEvent) {
  const isMouse = (event as PointerEvent).pointerType === 'mouse'
  open.value = isMouse || !open.value
}

function onFocusOut(event: FocusEvent) {
  if (!root.value?.contains(event.relatedTarget as Node | null)) open.value = false
}

function onEscape() {
  if (!open.value) return
  open.value = false
  button.value?.focus()
}
</script>

<template>
  <div
    ref="root"
    class="ProjectSwitcher"
    @pointerenter="onHover($event, true)"
    @pointerleave="onHover($event, false)"
    @focusout="onFocusOut"
    @keydown.esc="onEscape"
  >
    <button
      ref="button"
      type="button"
      class="button"
      :aria-expanded="open"
      :aria-controls="menuId"
      :aria-label="`${locale.label}: ${current?.text ?? locale.placeholder}`"
      @click="onClick"
    >
      {{ current?.text ?? locale.placeholder }}
      <span class="vpi-chevron-down chevron" aria-hidden="true" />
    </button>

    <div v-show="open" :id="menuId" class="menu">
      <ul class="list">
        <li v-for="project in locale.projects" :key="project.link">
          <a
            class="link"
            :class="{ active: project === current }"
            :href="withBase(project.link)"
            :aria-current="project === current || undefined"
            @click="open = false"
          >{{ project.text }}</a>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.ProjectSwitcher {
  position: relative;
  flex-shrink: 0;
}

.button {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0 0.5rem;
  height: var(--vp-nav-height);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--vp-c-text-1);
  transition: color 0.25s;
}

.ProjectSwitcher:hover .button {
  color: var(--vp-c-text-2);
}

.chevron {
  font-size: 0.875rem;
}

/* Starts inside the navbar so the pointer never leaves the switcher on its way to the menu */
.menu {
  position: absolute;
  top: calc(var(--vp-nav-height) / 2 + 1.25rem);
  right: 0;
}

.list {
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.75rem;
  padding: 0.75rem;
  min-width: 8rem;
  background-color: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
}

.link {
  display: block;
  border-radius: 0.375rem;
  padding: 0 0.75rem;
  line-height: 2rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  transition: background-color 0.25s, color 0.25s;
}

.link:hover {
  color: var(--vp-c-brand-1);
  background-color: var(--vp-c-default-soft);
}

.link.active {
  color: var(--vp-c-brand-1);
}

/* From here on the switcher sits next to the title, so the menu opens to the right */
@media (min-width: 48rem) {
  .ProjectSwitcher {
    margin-left: 1rem;
  }

  .menu {
    right: auto;
    left: 0;
  }
}
</style>
