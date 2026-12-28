<script setup lang="ts">
import { computed, ref } from 'vue'
import skillUrl from '../../skills/szlcsc-coupons/SKILL.md?url'

const props = defineProps<{ category: string | null }>()
const question = computed(() =>
  `帮我找立创商城${props.category ? `「${props.category}」` : '电容或电阻'}的品牌券，排除学生券，最低实付不超过 1 元。按面额从高到低列出前 5 张，附上品牌链接和数据更新时间。`
)
const command = 'npx skills add xiaowine/szlcsc-help --skill szlcsc-coupons'
const cli = ref(true)
const copied = ref('')
const copyFailed = ref(false)

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = text
    copyFailed.value = false
  } catch {
    copied.value = ''
    copyFailed.value = true
  }
}
</script>

<template>
  <div class="drawer-body skill-guide">
    <p>让 AI 按品类、预算和用券门槛比较本站的品牌券。安装查券技能后，复制下面的问题发给能联网的 AI 助手。</p>

    <section class="skill-example">
      <div class="skill-row">
        <h3>试试这样问</h3>
        <button class="skill-copy" aria-live="polite" @click="copy(question)">
          {{ copied === question ? '已复制' : '复制问题' }}
        </button>
      </div>
      <p>{{ question }}</p>
    </section>

    <section>
      <h3>获取查券技能</h3>
      <div class="skill-methods" role="group" aria-label="获取方式">
        <button :aria-pressed="cli" @click="cli = true">命令行安装</button>
        <button :aria-pressed="!cli" @click="cli = false">下载文件</button>
      </div>
      <template v-if="!cli">
        <a class="skill-download" :href="skillUrl" download="SKILL.md">下载 SKILL.md</a>
        <p>临时使用时，把文件和上面的问题一起发给 AI 助手即可，无需安装。长期使用时，将文件放入项目根目录下对应的文件夹，再打开新会话。</p>
        <dl class="skill-paths">
          <dt>Codex</dt>
          <dd><code>.agents/skills/szlcsc-coupons/</code></dd>
          <dt>Claude Code</dt>
          <dd><code>.claude/skills/szlcsc-coupons/</code></dd>
        </dl>
      </template>
      <template v-else>
        <p>需要 Node.js 和 npx。在项目目录中运行以下命令，按提示选择 AI 助手和安装范围。</p>
        <div class="skill-command">
          <div class="skill-row">
            <h4>终端</h4>
            <button class="skill-copy" aria-live="polite" @click="copy(command)">
              {{ copied === command ? '已复制' : '复制命令' }}
            </button>
          </div>
          <code>{{ command }}</code>
        </div>
        <p>安装后，在新会话中让助手使用 <strong>szlcsc-coupons</strong> 回答上面的问题。</p>
      </template>
    </section>
    <p v-if="copyFailed" role="alert">浏览器未允许复制，请选中上方文字手动复制。</p>
    <p class="skill-note">技能只查询和比较优惠券。具体商品能否用券，以立创商城结算页为准。</p>
  </div>
</template>
