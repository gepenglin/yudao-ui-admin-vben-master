<script lang="ts" setup>
defineOptions({
  name: 'VisualizationBigScreen',
});
</script>

<template>
  <div
    class="flex h-full w-full flex-col items-center justify-center bg-[#001529] p-4 text-white"
  >
    <h1 class="mb-4 text-4xl font-bold">可视化大屏</h1>
    <div class="grid w-full max-w-6xl grid-cols-3 gap-4">
      <div
        class="flex h-64 items-center justify-center rounded-lg bg-[#1f2937] p-6"
      >
        <span class="text-2xl">图表区域 1</span>
      </div>
      <div
        class="flex h-64 items-center justify-center rounded-lg bg-[#1f2937] p-6"
      >
        <span class="text-2xl">图表区域 2</span>
      </div>
      <div
        class="flex h-64 items-center justify-center rounded-lg bg-[#1f2937] p-6"
      >
        <span class="text-2xl">图表区域 3</span>
      </div>
      <div
        class="col-span-2 flex h-96 items-center justify-center rounded-lg bg-[#1f2937] p-6"
      >
        <span class="text-2xl">主图表区域</span>
      </div>
      <div
        class="flex h-96 items-center justify-center rounded-lg bg-[#1f2937] p-6"
      >
        <span class="text-2xl">图表区域 4</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Ensure full height */
:deep(#app) {
  height: 100%;
}
</style>
