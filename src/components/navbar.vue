<template>
    <nav class="main-nav">
        <router-link to="/stock" class="nav-link">
            <i class="fa-solid fa-book"></i> Informasi Bahan Ajar
        </router-link>
        <router-link to="/tracking" class="nav-link">
            <i class="fa-solid fa-truck-fast"></i> Tracking Pengiriman
        </router-link>

        <div class="submenu">
            <button class="nav-link submenu-toggle" @click="showSubmenu = !showSubmenu">
                <i class="fa-solid fa-chart-column"></i> Laporan
                <i class="fa-solid fa-caret-down"></i>
            </button>
            <div class="submenu-content" :class="{ 'show': showSubmenu }">
                <a href="#" class="submenu-item">Monitoring Progress DO Bahan Ajar</a>
                <a href="#" class="submenu-item">Rekap Bahan Ajar</a>
            </div>
        </div>

        <a href="#" class="nav-link">
            <i class="fa-solid fa-file-contract"></i> Histori Transaksi Bahan Ajar
        </a>

        <a href="#" class="nav-link" @click.prevent="handleLogout">
            <i class="fa-solid fa-right-from-bracket"></i> Logout
        </a>
    </nav>
</template>

<script setup>
import Swal from 'sweetalert2'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const showSubmenu = ref(false)
const router = useRouter()

const handleLogout = () => {
    Swal.fire({
        title: 'Apakah Anda yakin ingin logout?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ya, logout!',
        cancelButtonText: 'Batal',
        customClass: {
            confirmButton: 'swal-delete-btn',
            cancelButton: 'swal-cancel-btn'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            sessionStorage.clear();
            router.push('/login')
        }
    })
}

onMounted(() => {
    if (!sessionStorage.getItem('user')) router.push('/login')
})
</script>