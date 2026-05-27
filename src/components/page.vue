<template>
    <header class="main-header">
        <div class="menu-title">
            <router-link to="/" class="title-link">SITTA</router-link>
        </div>
        <navbar />
    </header>

    <slot name="title">
    </slot>

    <slot name="content"></slot>
</template>

<script setup>
import navbar from './navbar.vue'
</script>