<script setup>
// Share dialog, opened by the Share button in the header toolbar: a short
// optional message, then a link for the list, copied and shown.
// A native modal <dialog>: Escape, the × and a tap outside close it.
import { onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { t } from '@/i18n'
import { MESSAGE_MAX, copyText, shareLink } from '@/share'
import { shareOpen, shareSource } from '@/toolbar'
import { filterActive } from '@/filter'

const message = ref('')
const link = ref('')
const copied = ref(false)
const failed = ref(false)
const messageInput = ref(null)
const dialog = ref(null)
const canSend = typeof navigator.share === 'function'

onMounted(() => {
  dialog.value.showModal()
  messageInput.value?.focus()
})

function close() {
  shareOpen.value = false
}

// A tap on the dark backdrop lands on the <dialog> element itself.
function backdrop(event) {
  if (event.target === dialog.value) close()
}

async function makeLink() {
  failed.value = false
  try {
    link.value = await shareLink(shareSource.value.groups(), message.value)
  } catch {
    failed.value = true
    return
  }
  copied.value = await copyText(link.value)
}

async function send() {
  try {
    const text = message.value.trim()
    await navigator.share({ title: t('share.title'), ...(text ? { text } : {}), url: link.value })
  } catch {
    // Cancelled by the user: nothing to do.
  }
}

function selectAll(event) {
  event.target.select()
}
</script>

<template>
  <dialog ref="dialog" class="dialog share-box" aria-labelledby="share-title" @close="close" @click="backdrop">
    <div class="dialog__head">
      <h2 id="share-title" class="with-icon">
        <AppIcon name="share" :size="20" />
        {{ shareSource?.reply ? t('nav.reply') : t('nav.share') }}
      </h2>
      <button type="button" class="dialog__x" :title="t('common.close')" :aria-label="t('common.close')" @click="close">
        <AppIcon name="close" :size="20" />
      </button>
    </div>
    <form @submit.prevent="makeLink">
      <label class="share-box__label" for="share-message">{{ t('share.messageLabel') }}</label>
      <textarea
        id="share-message"
        ref="messageInput"
        :value="message"
        rows="2"
        :maxlength="MESSAGE_MAX"
        :placeholder="t('share.placeholder')"
        @input="message = $event.target.value; link = ''"
      />
      <p class="share-box__count">{{ message.length }} / {{ MESSAGE_MAX }}</p>
      <p v-if="filterActive && !shareSource?.reply" class="share-box__filtered">
        <AppIcon name="filter" :size="16" /> {{ t('share.filtered') }}
      </p>
      <div v-if="!link" class="share-box__actions">
        <button type="submit" class="with-icon"><AppIcon name="link" :size="18" /> {{ t('share.copy') }}</button>
        <button type="button" class="secondary" @click="close">{{ t('common.cancel') }}</button>
      </div>
    </form>

    <p v-if="failed" class="share-box__msg error" role="status">{{ t('share.failed') }}</p>
    <template v-else-if="link">
      <p class="share-box__msg" role="status">
        <AppIcon name="checkbox" :size="18" />
        {{ copied ? t('share.copied') : t('share.copyThis') }}
      </p>
      <input class="share-box__link" :value="link" readonly :aria-label="t('share.linkAria')" @focus="selectAll" />
      <div class="share-box__actions">
        <button v-if="canSend" type="button" class="with-icon" @click="send">
          <AppIcon name="share" :size="18" /> {{ t('share.send') }}
        </button>
        <button type="button" class="secondary" @click="close">{{ t('common.close') }}</button>
      </div>
    </template>
  </dialog>
</template>

<style scoped>
/* Open just below the toolbar, near the share button, rather than centred. */
.share-box {
  margin: 4.25rem auto auto;
  max-height: calc(100dvh - 5.25rem);
  overflow-y: auto;
}
h2 :deep(svg) {
  color: var(--accent);
}
.share-box__label {
  display: block;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.3rem;
}
textarea {
  width: 100%;
  font: inherit;
  color: inherit;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 0.5rem 0.65rem;
  resize: vertical;
}
textarea:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.share-box__filtered {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0 0 0.6rem;
  font-size: 0.85rem;
  color: var(--accent);
}
.share-box__count {
  margin: 0.15rem 0 0.5rem;
  text-align: right;
  font-size: 0.75rem;
  color: var(--muted);
}
.share-box__msg {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0.25rem 0 0.5rem;
  font-size: 0.9rem;
}
.share-box__msg :deep(svg) {
  color: var(--accent);
}
.share-box__msg.error {
  color: var(--danger);
  margin: 0;
}
.share-box__link {
  width: 100%;
  font-size: 0.8rem;
  color: var(--muted);
}
.share-box__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
</style>
