<template>
    <page>
        <template #title>
            <div class="title-card">
                <h3>Dashboard</h3>
                <div class="subtitle">{{ greetUser }}</div>
            </div>
        </template>

        <template #content>
            <div class="main-card dashboard-container">

                <div class="dashboard-title">
                    <h1>SITTA UT</h1>
                    <p>Sistem Informasi Tiras dan Transaksi Bahan Ajar</p>
                </div>

                <div class="menu-grid">
                    <div class="menu-window" @click="redirectPage('/stock')">
                        <i class="fa-solid fa-book"></i>
                        <span class="menu-link">
                            Informasi Bahan Ajar
                        </span>
                    </div>
                    <div class="menu-window" @click="redirectPage('/tracking')">
                        <i class="fa-solid fa-truck-fast"></i>
                        <span class="menu-link">
                            Tracking Pengiriman
                        </span>
                    </div>
                    <div class="menu-window" @click="showMenuLaporan">
                        <i class="fa-solid fa-chart-column"></i>
                        <span class="menu-link">
                            Laporan
                        </span>
                    </div>
                    <div class="menu-window">
                        <i class="fa-solid fa-file-contract"></i>
                        <span class="menu-link">
                            History Transasksi Bahan Ajar
                        </span>
                    </div>
                </div>
            </div>
        </template>
    </page>
</template>

<script setup>
import page from '@/components/page.vue'
import Swal from 'sweetalert2'
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

const redirectPage = (dest) => router.push(dest)

const greetUser = computed(() => {
    let greeting = getGreeting()

    const user = sessionStorage.getItem('user')
    if (sessionStorage.getItem('user')) {
        greeting = `${greeting}, ${user}`
    }

    return greeting
})

const getGreeting = () => {
    const now = new Date()
    const hour = now.getHours()

    if (hour >= 5 && hour < 12) {
        return "Selamat Pagi"
    } else if (hour >= 12 && hour < 15) {
        return "Selamat Siang"
    } else if (hour >= 15 && hour < 18) {
        return "Selamat Sore"
    } else {
        return "Selamat Malam"
    }
}

const showMenuLaporan = () => {
    Swal.fire({
        title: 'Laporan',
        html: `
                <div class="menu-laporan">
                    <a href="#" class="menu-item">
                        📊 Monitoring Progress DO Bahan Ajar
                    </a>

                    <a href="#" class="menu-item">
                        📁 Rekap Bahan Ajar
                    </a>
                </div>
                `,
        showConfirmButton: false,
        width: '400px',
        showCloseButton: true,
        customClass: {
            popup: 'swal-popup',
        }
    })
}
</script>