<script setup lang="ts">
import { ref } from 'vue';

import { UResult } from '@uilo/kit-result';

const resultImage =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Crect width=%2224%22 height=%2224%22 fill=%22%234F7CFF%22/%3E%3C/svg%3E';
const image = ref('/broken.png');

const switchImage = (): void => {
  image.value = resultImage;
};
</script>

<template>
  <section id="coverage-result">
    <UResult
      status="empty"
      title="图片回退"
      description="图片加载失败后切换地址恢复显示"
      :image="image"
      image-alt="结果插图"
    />
    <button id="coverage-result-switch" type="button" @click="switchImage">切换结果图片</button>
  </section>
</template>
