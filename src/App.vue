<script setup lang="ts">
import { ref, shallowRef, computed, onMounted, onUnmounted } from 'vue'
import type { CouponCategory, CouponSnapshot } from './types'
import TopBar from './components/TopBar.vue'
import Sidebar from './components/Sidebar.vue'
import CouponPanel from './components/CouponPanel.vue'
import InfoModal from './components/InfoModal.vue'

const snapshot = shallowRef<CouponSnapshot>({ updated_at: '', total: 0, coupons: [] })
const loading = ref(true)
const errorMsg = ref('')

const searchTerm = ref('')
const drawer = ref<'info' | 'skill' | null>(null)
let drawerTrigger: HTMLElement | null = null
const selectedCategory = ref<string | null>(null)

const categories = computed(() => {
  const groups = new Map<string, CouponCategory>()
  // 快照已按领取人数降序排列，各分类只保存同一张券的引用。
  for (const coupon of snapshot.value.coupons) {
    for (const name of coupon.catalog_groups) {
      let group = groups.get(name)
      if (!group) {
        group = { name, coupons: [], brandIds: new Set(), received: 0 }
        groups.set(name, group)
      }
      group.coupons.push(coupon)
      group.brandIds.add(coupon.brand_id)
      group.received += coupon.receive_customer_num
    }
  }
  return groups
})

const brandCount = computed(() => new Set(snapshot.value.coupons.map(c => c.brand_id)).size)
const selectedGroup = computed(() =>
  selectedCategory.value ? categories.value.get(selectedCategory.value) : undefined
)

function updateSeo(category: string | null) {
  const title = category
    ? `${category}优惠券 - 立创商城优惠券助手`
    : '立创商城优惠券助手'
  const description = category
    ? `查看${category}分类下的立创商城优惠券信息`
    : '立创商城优惠券助手 - 帮助选择立创商城优惠券的工具网站'
  const url = new URL(window.location.href)
  url.search = category ? `?category=${encodeURIComponent(category)}` : ''

  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url.toString())
}

function syncCategoryFromUrl() {
  const category = new URLSearchParams(window.location.search).get('category')
  selectedCategory.value =
    category && categories.value.has(category) ? category : null
  updateSeo(selectedCategory.value)
}

function selectCategory(category: string | null, replace = false) {
  selectedCategory.value = category
  const url = category
    ? `/?category=${encodeURIComponent(category)}`
    : '/'
  window.history[replace ? 'replaceState' : 'pushState']({}, '', url)
  updateSeo(category)
}

function onPopstate() {
  syncCategoryFromUrl()
}

async function loadData() {
  try {
    const response = await fetch('data/coupon_details.json', { cache: 'no-cache' })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const data: CouponSnapshot = await response.json()
    if (!Array.isArray(data.coupons) || data.coupons.length !== data.total) {
      throw new Error('优惠券明细格式错误')
    }
    snapshot.value = data
    syncCategoryFromUrl()
  } catch {
    errorMsg.value = '数据加载失败，请稍后重试'
  } finally {
    loading.value = false
  }
}

function openDrawer(section: 'info' | 'skill') {
  drawerTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
  drawer.value = section
}

function restoreFocus() {
  drawerTrigger?.focus()
  drawerTrigger = null
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    if (drawer.value) drawer.value = null
    else if (selectedCategory.value) selectCategory(null)
  }
}

onMounted(() => {
  window.addEventListener('popstate', onPopstate)
  document.addEventListener('keydown', onKeydown)
  loadData()
})

onUnmounted(() => {
  window.removeEventListener('popstate', onPopstate)
  document.removeEventListener('keydown', onKeydown)
})

</script>

<template>
  <div class="app-layout" :inert="drawer !== null">
    <TopBar @open="openDrawer" />

    <div class="app-body" :class="{ 'has-selection': selectedCategory }">
      <Sidebar
        :categories="categories"
        :run-time="snapshot.updated_at"
        :brand-count="brandCount"
        :loading="loading"
        :search="searchTerm"
        :selected="selectedCategory"
        @update:search="searchTerm = $event"
        @update:selected="selectCategory"
      />

      <CouponPanel
        :category="selectedGroup"
        :loading="loading"
        :error="errorMsg"
        @back="selectCategory(null)"
      />
    </div>
  </div>
  <InfoModal
    :section="drawer"
    :category="selectedCategory"
    :updated-at="snapshot.updated_at"
    @show-skill="drawer = 'skill'"
    @close="drawer = null"
    @closed="restoreFocus"
  />
</template>

