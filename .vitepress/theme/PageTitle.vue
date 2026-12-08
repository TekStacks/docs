<script setup lang="ts">
// The guide's title as its one h1: the pages keep it in frontmatter, which the default theme does not print.
import { useData } from 'vitepress'
const { frontmatter } = useData()
</script>

<template>
    <h1 v-if="frontmatter.title" class="ts-page-title">{{ frontmatter.title }}</h1>
</template>
