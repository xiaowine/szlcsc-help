<script setup lang="ts">
import { computed, ref } from 'vue'
import Icon from './Icon.vue'
import SkillGuide from './SkillGuide.vue'

const props = defineProps<{
  section: 'info' | 'skill' | null
  category: string | null
  updatedAt: string
}>()
const emit = defineEmits<{ close: [], closed: [], showSkill: [] }>()
const title = computed(() => props.section === 'skill' ? 'AI 帮选' : '使用说明')
const closeButton = ref<HTMLButtonElement | null>(null)

function showSkill() {
  closeButton.value?.focus()
  emit('showSkill')
}
</script>

<template>
  <Teleport to="body">
    <Transition
      name="drawer"
      :duration="250"
      @enter="closeButton?.focus()"
      @after-leave="emit('closed')"
    >
      <div
        v-if="section"
        class="drawer-wrap"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <div class="drawer-backdrop" @click="emit('close')" />
        <div class="drawer-panel">
          <div class="drawer-head">
            <h2 class="drawer-title">{{ title }}</h2>
            <button
              ref="closeButton"
              class="drawer-close"
              @click="emit('close')"
              aria-label="关闭"
            >
              <Icon name="xmark" />
            </button>
          </div>

          <SkillGuide v-if="section === 'skill'" :category="category" />
          <div v-else class="drawer-body usage-guide">
            <section>
              <h3>怎么找到合适的优惠券？</h3>
              <ol class="usage-steps">
                <li>
                  <h4>搜元器件分类</h4>
                  <p>在分类搜索框输入「电容」或「MCU」，点开匹配的分类。想比较更多品牌，可以按「品牌数」排序。</p>
                </li>
                <li>
                  <h4>看门槛，算实付</h4>
                  <p>以满 16 元减 15 元的商品券为例，只有符合用券条件的商品才计入门槛。</p>
                  <dl class="usage-example">
                    <div><dt>买 16 元</dt><dd>最低实付 <strong>1 元</strong></dd></div>
                    <div><dt>买 20 元</dt><dd>实际支付 <strong>5 元</strong></dd></div>
                  </dl>
                  <p>运费券只抵扣运费。标有「学生认证」的券还需要相应资格。</p>
                </li>
                <li>
                  <h4>去商城选购和领券</h4>
                  <p>点击券条目可打开立创商城的品牌页。请在商城领券中心领取，并在结算时确认所选型号能否用券。</p>
                </li>
              </ol>
            </section>

            <button class="usage-ai" @click="showSkill">
              <Icon name="microchip" />
              <span>
                <strong>试试 AI 帮选</strong>
                <span>{{ category ? `按「${category}」生成查券问题` : '按品类、预算和最低实付筛选优惠券' }}</span>
              </span>
              <Icon name="arrow-left" />
            </button>

            <section class="usage-questions">
              <h3>常见问题</h3>
              <details>
                <summary>为什么有些券在这里找不到？</summary>
                <p>本站收录门槛与面额之差不超过 15 元的品牌券，排除新人专享券和 PLUS 分组。没有分类信息的品牌也不会出现在分类列表里。</p>
              </details>
              <details>
                <summary>领取人数越多，优惠越大吗？</summary>
                <p>领取人数只反映热度。分类内按领取人数从高到低排列。同一品牌可能有多张券，比较时请看自己的购买金额、券面额和使用限制。</p>
              </details>
              <details>
                <summary>数据多久更新一次？</summary>
                <p>本站定期同步立创商城领券中心的数据，每月 1 至 7 日每天更新，其他日期在周二和周五更新。实际有效期和剩余名额以商城为准。</p>
                <p v-if="updatedAt">最近同步于 {{ updatedAt }}（北京时间）。</p>
              </details>
              <details>
                <summary>访问统计与项目声明</summary>
                <p>
                  本站使用
                  <a href="https://clarity.microsoft.com/" target="_blank" rel="noopener noreferrer">Microsoft Clarity</a>
                  分析页面浏览、点击热图和会话回放，用于改进体验。查券无需提供商城账号或姓名。
                </p>
                <p>本项目仅供选券参考，不代领或下单，不涉及商业行为。如有侵权，请通过
                  <a href="https://github.com/xiaowine/szlcsc-help/issues" target="_blank" rel="noopener noreferrer">GitHub</a>
                  联系我们处理。</p>
              </details>
            </section>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
